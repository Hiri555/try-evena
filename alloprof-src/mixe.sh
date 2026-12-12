#!/bin/bash
set -e
D=/tmp/claude-0/s/782651167954/scratchpad/alloprof/build; cd $D
VG=${1:-15.5}; R=${2:-2.5}; V=${3:-1.25}
VOIX="highpass=f=90,acompressor=threshold=-26dB:ratio=5:attack=3:release=200:makeup=1,volume=${VG}dB,alimiter=limit=0.891:attack=5:release=60"
# stems pour mesurer l'ecart voix / musique
ffmpeg -y -hide_banner -v error -i voix.wav -i mus.wav -filter_complex "\
[0:a]${VOIX},asplit=2[vo][sc];\
[1:a][sc]sidechaincompress=threshold=0.060:ratio=$R:attack=15:release=320:makeup=1,volume=$V[mud];\
[vo]apad,atrim=0:76.566667,aresample=16000[vx];[mud]apad,atrim=0:76.566667,aresample=16000[mx]" \
-map "[vx]" -f s16le sv.raw -map "[mx]" -f s16le sm.raw
python3 -I -c "
import numpy as np
SR=16000
L=lambda p:(lambda x:(lambda n:20*np.log10(np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1))+1e-12))(SR//10))(np.fromfile(p,dtype='<i2').astype(np.float32)/32768)
v,m=L('sv.raw'),L('sm.raw'); n=min(len(v),len(m)); v,m=v[:n],m[:n]
p=v>(v.max()-28)
print(f'voix {v[p].mean():6.1f} | mus sous parole {m[p].mean():6.1f} | ECART {v[p].mean()-m[p].mean():5.1f} dB | mus seule {m[~p].mean():6.1f} | duck {m[~p].mean()-m[p].mean():4.1f} dB')"
# mix complet
ffmpeg -y -hide_banner -v error -i voix.wav -i mus.wav -i sfx.wav -filter_complex "\
[0:a]${VOIX},asplit=2[vo][sc];\
[1:a][sc]sidechaincompress=threshold=0.060:ratio=$R:attack=15:release=320:makeup=1,volume=$V[mud];\
[vo][mud][2:a]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:76.566667,asetpts=N/SR/TB[a]" \
-map "[a]" -c:a pcm_s24le passA.wav
ffmpeg -hide_banner -i passA.wav -af loudnorm=I=-14:print_format=summary -f null - 2>&1 | grep -E "Input Integrated|Input True Peak|Input LRA"
