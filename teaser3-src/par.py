import sys, os, multiprocessing as mp
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
OUT="/tmp/claude-0/s/782651167954/scratchpad/t3/frames"
def job(a):
    import render3
    i0,i1=a
    for i in range(i0,i1):
        render3.frame(i/render3.FPS).save(f"{OUT}/f{i:05d}.jpg", quality=92)
    return i1-i0
if __name__=="__main__":
    import render3
    os.makedirs(OUT,exist_ok=True)
    n=int(render3.DUR*render3.FPS); P=int(sys.argv[1]) if len(sys.argv)>1 else 8
    ch=[(i,min(i+34,n)) for i in range(0,n,34)]
    with mp.Pool(P) as p:
        for k,r in enumerate(p.imap_unordered(job,ch)): pass
    print("frames:",len(os.listdir(OUT)),"attendues:",n)
