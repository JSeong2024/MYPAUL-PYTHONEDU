from pathlib import Path
try:
    a,b=input().split()
    a=Path(a)
    t=False
    for path in a.rglob('*'):
        if b=='파일' and path.is_file():
            if t:
                print(', ',end='')
            print(path.name,end='')
            t=True
        if b=='폴더' and path.is_dir():
            if t:
                print(', ',end='')
            print(path.name,end='')
            t=True
    if not t:
        print('빈 폴더',end='')
    print()
except:
    exit()