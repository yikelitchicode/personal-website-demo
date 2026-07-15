# personal-website-demo

簡單的個人網站 demo，使用純 HTML/CSS，可直接部署到 Cloudflare Pages。

## 本地預覽

```bash
python3 -m http.server 4173
```

然後打開 <http://localhost:4173>

## 結構

- `index.html`：頁面內容
- `styles.css`：樣式

## 部署到 Cloudflare Pages

這個專案是純靜態網站，build output directory 直接使用根目錄 `/` 即可。
