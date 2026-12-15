def conditionprint(i):
    print(f'처음 실행: 첫째 권 {'대여 가능' if i[0][2]==1 else '대여 중'}, 둘째 권 {'대여 가능' if i[1][2]==1 else '대여 중'}, 바다의 지도 {'대여 가능' if i[2][2]==1 else '대여 중'}')

d={}
l=[]
for _ in range(3):
    a=list(input().split())
    v=int(a[-1])
    k=''
    for i in range(len(a)-1):
        k+=a[i]+' '
    k=k.strip()
    d[k]=d.get(k,0)+1
    l.append([k,d[k],v])         # 책이름,처음 상태(1:대여가능, 0:대여 중)를 각 책마다 받아서 딕셔너리에 저장, 리스트에는 책과 그 책 겹치는 번호를 저장
name=['첫','둘','셋']
books=[]
for k,v in d.items():
    if v>1:
        for i in range(3):
            if l[i][0]==k:
                books.append(i)
conditionprint(l)
for i in range(3):
    t= True
    request=input().strip()  #  대여 혹은  반납으로 문자열로 받음
    if request[-2:]=='대여':
        if '째 권'==request[1:-2].strip():
            for j in range(3):
                if request[0]==name[j]:
                    if l[books[j]][2]==1:
                        t=False
                        l[books[j]][2]=0
        else:
            for j in range(3):
                if request[:-2].strip()==l[j][0]:
                    if l[j][2]==1:
                        l[j][2]=0
                        t=False
        if t:
            print('요청하신 책이 이미 대여중입니다')
    elif request[-2:]=='반납':
        if '째 권'==request[1:-2].strip():
            for j in range(3):
                if request[0]==name[j]:
                    if l[books[j]][2]==0:
                        l[books[j]][2]=1
                        t=False
        else:
            for j in range(3):
                if request[:-2].strip()==l[j][0]:
                    if l[j][2]==0:
                        l[j][2]=1
                        t=False
        if t:
            print('요청하신 책은 도서관에 있습니다')
    else:
        print('요청이 잘못되었습니다')
    if not t:
        conditionprint(l)