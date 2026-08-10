# 網域註冊與 Cloudflare Pages 部署教學

> 本文件是給您本人操作的步驟教學。網域註冊、Cloudflare 帳號設定涉及金流與帳號歸屬，只能由您親自完成，我這邊已經把網站程式碼準備好了，跟著以下步驟操作即可上線。

---

## 第一步：註冊網域 `drwu-mindcare.com`

1. 前往 [Cloudflare Registrar](https://dash.cloudflare.com/) 註冊或登入帳號（沒有帳號的話先免費註冊一個）
2. 左側選單找到「Domain Registration」→「Register a Domain」，或直接用網站上方搜尋列輸入 `drwu-mindcare.com` 查詢
3. 確認可以註冊後，填寫聯絡資訊並完成付款（`.com` 網域 Cloudflare 是用成本價，一年約 USD $9–10）
4. 註冊完成後，這個網域會自動掛在您的 Cloudflare 帳號底下，DNS 也會由 Cloudflare 管理（這對第三步很重要）

> 若您已經有慣用的網域註冊商（GoDaddy、PChome 等）也可以在那邊註冊，只是後面「DNS 指向 Cloudflare」會多一個步驟，我會在第三步附註說明。

---

## 第二步：在 Cloudflare Pages 建立部署專案

1. 在 Cloudflare Dashboard 左側選單找到「Workers & Pages」
2. 點選「Create application」→「Pages」→「Connect to Git」
3. 授權 Cloudflare 存取您的 GitHub 帳號，選擇這個 repo：`YeyeJames/psychiatristwu`
4. 選擇要部署的分支：`claude/wu-doctor-brand-website-djvseg`（目前開發分支；正式上線前建議之後合併到 `main`，並改為部署 `main` 分支，才是長期穩定作法）
5. 建置設定（Build settings）填入：
   - **Framework preset**：選擇 `Astro`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
6. 點選「Save and Deploy」，Cloudflare 會自動抓取程式碼、安裝套件、建置並部署，第一次部署約 1–2 分鐘
7. 部署完成後，Cloudflare 會給您一個暫時網址（類似 `xxx.pages.dev`），可以先用這個網址檢查網站是否正常顯示——**這個網址只是暫時的，之後綁定自訂網域後訪客就不會再看到它**

---

## 第三步：綁定自訂網域 `www.drwu-mindcare.com`

### 情況 A：網域是在 Cloudflare 註冊的（照第一步操作的話就是這種情況）

1. 進到剛剛建立的 Pages 專案，點選「Custom domains」分頁
2. 點選「Set up a custom domain」，輸入 `www.drwu-mindcare.com`
3. Cloudflare 會自動幫您加好 DNS 記錄（因為網域也在同一個帳號下），通常幾分鐘內生效
4. 建議同時也把裸網域 `drwu-mindcare.com`（不含 www）一併設定重新導向到 `www.drwu-mindcare.com`，作法：
   - 在 Pages 專案的 Custom domains 也加入 `drwu-mindcare.com`
   - 到 Cloudflare 的「Rules」→「Redirect Rules」設定：訪問 `drwu-mindcare.com/*` 一律 301 導向 `https://www.drwu-mindcare.com/$1`

### 情況 B：網域是在其他註冊商（GoDaddy／PChome 等）

1. 到該註冊商的 DNS 設定頁面，把 Nameserver 改成 Cloudflare 提供的兩組（在 Cloudflare 加入網域時會顯示，例如 `xxx.ns.cloudflare.com`）
2. Nameserver 生效通常需要數小時到 24 小時
3. 生效後，回到 Cloudflare，剩下步驟跟情況 A 相同

### 確認 HTTPS

Cloudflare Pages 會自動簽發 SSL 憑證，網域綁定生效後，`https://www.drwu-mindcare.com` 應該就能正常開啟並顯示鎖頭圖示，不需要額外設定。

---

## 第四步：之後怎麼更新內容

只要之後有新文章或修改，走這個流程即可自動上線，不需要重複前面的設定：

1. 我（或您）修改程式碼／新增文章的 Markdown 檔案
2. `git commit` + `git push` 到 Cloudflare Pages 綁定的分支
3. Cloudflare 會自動偵測到新的 commit，重新建置並部署，通常 1–2 分鐘內新內容就會上線

---

## 檢查清單

- [ ] 已在 Cloudflare 註冊或轉入 `drwu-mindcare.com`
- [ ] 已建立 Cloudflare Pages 專案並成功部署一次（能看到 `xxx.pages.dev` 暫時網址正常顯示）
- [ ] 已綁定 `www.drwu-mindcare.com` 自訂網域，且 HTTPS 正常
- [ ] 已設定裸網域 `drwu-mindcare.com` 重新導向到 `www.drwu-mindcare.com`
- [ ] 用手機與電腦分別開啟 `https://www.drwu-mindcare.com` 確認畫面正常

完成以上，網站就有了長期穩定的正式入口。接下來可以進行 Google Search Console 註冊（提交 sitemap）與 Google 商家檔案（GBP）申請，這兩項我可以之後再寫成教學。
