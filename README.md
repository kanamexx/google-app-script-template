# google-app-script-template

clasp login

clasp clone <<YOUR SCRIPT_ID>>


clasp status




## 

# 1. 一旦、rootDirをカレントに設定し直す
clasp clone rootDir .

# 2. statusを確認（ここで src/main.ts が見えるはず）
clasp status

# 3. 再び rootDir を src に戻す
clasp clone rootDir src

# 4. 再度 status を確認
clasp status