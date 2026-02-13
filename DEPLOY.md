# JK 뜨개방 홈페이지 배포 가이드 (초보자용)

Next.js 사이트는 **Vercel**에서 무료로 배포하기가 가장 쉽습니다.  
아래 순서대로만 하시면 됩니다.

---

## 1단계: 배포 전에 한 번 확인하기

터미널(또는 Cursor 하단 터미널)을 열고 프로젝트 폴더에서 아래를 입력하세요.

```bash
pnpm build
```

`Build completed` 같은 문구가 나오고 에러가 없으면 다음 단계로 가면 됩니다.  
에러가 나오면 그 내용을 복사해서 수정이 필요합니다.

---

## 2단계: GitHub에 코드 올리기

배포 서비스(Vercel)가 코드를 가져가려면 **GitHub**에 프로젝트를 올려두는 것이 좋습니다.

### 2-1. GitHub 가입

1. https://github.com 접속
2. **Sign up**으로 무료 계정 만들기

### 2-2. 새 저장소(Repository) 만들기

1. 로그인 후 오른쪽 위 **+** → **New repository** 클릭
2. **Repository name**에 예: `jk-knitting-website` 입력
3. **Public** 선택
4. **Create repository** 클릭 (README 등 추가 안 해도 됨)

### 2-3. 컴퓨터에서 GitHub에 올리기

**방법 A: Cursor/VS Code 터미널 사용 (Git 설치되어 있을 때)**

프로젝트 폴더(`knitting-shop-website`)에서:

```bash
git init
git add .
git commit -m "첫 배포"
git branch -M main
git remote add origin https://github.com/여기에본인아이디/jk-knitting-website.git
git push -u origin main
```

- `여기에본인아이디`는 본인 GitHub 아이디로 바꾸세요.
- GitHub 비밀번호 대신 **Personal Access Token**을 쓰라고 나오면, GitHub → Settings → Developer settings → Personal access tokens 에서 토큰을 만들고 그걸 비밀번호 자리에 입력하면 됩니다.

**방법 B: GitHub 웹사이트에서 올리기 (Git 없을 때)**

1. GitHub 저장소 페이지에서 **uploading an existing file** 링크 클릭
2. 프로젝트 폴더 안의 **모든 파일·폴더**를 끌어다 놓기 (단, `node_modules` 폴더는 제외)
3. 맨 아래 **Commit changes** 클릭

---

## 3단계: Vercel 가입 및 배포

### 3-1. Vercel 가입

1. https://vercel.com 접속
2. **Sign Up** 클릭
3. **Continue with GitHub** 선택 후 GitHub로 로그인 (가장 편함)

### 3-2. 프로젝트 불러오기

1. 로그인 후 **Add New…** → **Project** 클릭
2. **Import Git Repository**에서 방금 만든 저장소(예: `jk-knitting-website`) 선택
3. **Import** 클릭

### 3-3. 설정 후 배포

1. **Framework Preset**에 `Next.js`가 잡혀 있는지 확인 (보통 자동)
2. **Root Directory**는 비워 두기
3. **Deploy** 버튼 클릭
4. 1~2분 기다리면 **Congratulations** 화면이 나옵니다.

### 3-4. 주소 확인

- **Visit** 버튼을 누르면 배포된 홈페이지가 열립니다.
- 주소는 `https://프로젝트이름.vercel.app` 형태입니다.
- 이 주소를 북마크하거나 SNS에 공유하면 됩니다.

---

## 4단계: 나중에 수정했을 때 다시 배포하기

- GitHub에 코드를 올려두었다면:  
  수정 후 `git add .` → `git commit -m "문구 수정"` → `git push` 만 하면  
  Vercel이 자동으로 다시 빌드해서 같은 주소에 반영됩니다.
- Vercel 대시보드에서 **Deployments** 탭에서 배포 기록도 볼 수 있습니다.

---

## 자주 묻는 것

- **비용**: 위 방식은 Vercel 무료 플랜으로 충분합니다.
- **도메인**: 나중에 본인 도메인(예: `www.jk-knitting.com`)을 연결할 수도 있습니다. Vercel 프로젝트 → **Settings** → **Domains**에서 추가 가능합니다.
- **에러가 날 때**: 터미널에서 `pnpm build`를 먼저 실행해 보고, 에러 메시지를 확인한 뒤 수정하면 됩니다.

궁금한 점 있으면 어떤 단계에서 막혔는지 알려주시면 됩니다.
