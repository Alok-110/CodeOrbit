
```
CodeOrbit
├─ backend
│  ├─ .env
│  ├─ package-lock.json
│  ├─ package.json
│  └─ src
│     ├─ configs
│     │  ├─ db.js
│     │  └─ redis.js
│     ├─ controllers
│     │  ├─ aiController.js
│     │  ├─ authController.js
│     │  ├─ problemController.js
│     │  ├─ submissionController.js
│     │  └─ userController.js
│     ├─ index.js
│     ├─ middlewares
│     │  ├─ adminMiddleware.js
│     │  └─ tokenValidator.js
│     ├─ models
│     │  ├─ problemModel.js
│     │  ├─ submissionModel.js
│     │  └─ userModel.js
│     ├─ routes
│     │  ├─ aiRoutes.js
│     │  ├─ authRoutes.js
│     │  ├─ problemRoutes.js
│     │  ├─ submissionRoutes.js
│     │  └─ userRoutes.js
│     ├─ services
│     │  ├─ judge0Services.js
│     │  ├─ problemServices.js
│     │  ├─ runCodeServices.js
│     │  └─ submissionServices.js
│     └─ utils
│        ├─ languageMap.js
│        └─ validator.js
└─ frontend
   ├─ .vite
   │  └─ deps
   │     ├─ package.json
   │     └─ _metadata.json
   ├─ eslint.config.js
   ├─ index.html
   ├─ package-lock.json
   ├─ package.json
   ├─ public
   │  ├─ favicon.svg
   │  └─ icons.svg
   ├─ README.md
   ├─ src
   │  ├─ App.css
   │  ├─ App.jsx
   │  ├─ assets
   │  │  ├─ hero.png
   │  │  ├─ react.svg
   │  │  └─ vite.svg
   │  ├─ authSlice.js
   │  ├─ components
   │  │  ├─ Navbar.jsx
   │  │  └─ OrboAI.jsx
   │  ├─ index.css
   │  ├─ main.jsx
   │  ├─ pages
   │  │  ├─ HomePage.jsx
   │  │  ├─ Login.jsx
   │  │  ├─ ProblemSolverPage.jsx
   │  │  ├─ ProblemsPage.jsx
   │  │  └─ SignUp.jsx
   │  ├─ store
   │  │  └─ store.js
   │  └─ utils
   │     └─ axiosClient.js
   └─ vite.config.js

```