import sys, os, multiprocessing as mp
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
OUT="/tmp/claude-0/s/782651167954/scratchpad/t3/frames"
def job(ids):
    import render3
    for i in ids:
        render3.frame(i/render3.FPS).save(f"{OUT}/f{i:05d}.jpg", quality=92)
    return len(ids)
if __name__=="__main__":
    import render3
    os.makedirs(OUT,exist_ok=True)
    n=int(render3.DUR*render3.FPS)
    have={int(x[1:6]) for x in os.listdir(OUT) if x.startswith("f")}
    todo=[i for i in range(n) if i not in have]
    print("a faire:",len(todo),flush=True)
    ch=[todo[i:i+20] for i in range(0,len(todo),20)]
    with mp.Pool(6) as p:
        for _ in p.imap_unordered(job,ch): pass
    print("frames:",len(os.listdir(OUT)),"/",n)
