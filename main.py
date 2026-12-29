import os

d = os.environ.get("MAKEFUN_INPUT_DIR", "/input")
o = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
name = os.listdir(d)[0]
data = open(os.path.join(d, name), "rb").read()
out = []
for line in data.split(b"\n")[:-1]:
    n = 1
    q = False
    i = 0
    L = len(line)
    while i < L:
        c = line[i]
        if c == 34:
            if q and i + 1 < L and line[i + 1] == 34:
                i += 1
            else:
                q = not q
        elif c == 44 and not q:
            n += 1
        i += 1
    out.append(str(n))
open(os.path.join(o, name[:-2] + "out"), "wb").write(("\n".join(out) + "\n").encode())
