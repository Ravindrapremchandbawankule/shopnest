# ShopNest Deployment Guide (Render)

Aapka project Render par deploy karne ke liye bilkul taiyar hai. Maine `render.yaml` file create kar di hai, jo setup ko automate kar degi.

## Steps to Deploy:

### 1. GitHub par Push Karein
Sabse pehle apna code GitHub repository par push karein:
```bash
git add .
git commit -m "Add render deployment configuration"
git push origin main
```

### 2. Render par Blueprint Connect Karein
1.  [Render Dashboard](https://dashboard.render.com/) par jayein.
2.  **"New +"** button par click karein aur **"Blueprint"** select karein.
3.  Apni GitHub repository connect karein.
4.  Render aapki `render.yaml` file detect kar lega.

### 3. Environment Variables Set Karein
Jab aap Blueprint connect karenge, Render aapse kuch variables maangega (kyuki maine unhe `sync: false` rakha hai security ke liye):

**Backend (shopnest-backend) ke liye:**
*   `MONGO_URI`: Aapka MongoDB Atlas connection string.
*   `RAZORPAY_KEY_ID`: Aapka Razorpay Test Key ID.
*   `RAZORPAY_KEY_SECRET`: Aapka Razorpay Test Key Secret.

**Note:** `FRONTEND_URL` aur `NEXT_PUBLIC_API_URL` maine automatically link kar diye hain, toh unhe manually set karne ki zaroorat nahi hai.

### 4. Deploy!
**"Apply"** par click karein. Render pehle backend aur fir frontend build karna shuru kar dega.

## Important Tips:
- **Free Tier:** Render ke free tier par backend "sleep" mode mein chala jata hai agar use na ho. Pehli request mein 30-60 seconds lag sakte hain.
- **CORS:** Maine `render.yaml` mein `FRONTEND_URL` ko automatically backend se connect kar diya hai, toh CORS errors nahi aane chahiye.

Agar koi error aata hai, toh mujhe batayein!
