# Financial Compounding Visualizer

A dynamic, highly visual, and interactive financial compounding calculator. Built with modern, responsive aesthetics using Vanilla JavaScript, HTML, CSS, and Chart.js.

## Features

- **Interactive Sliders**: Real-time reactive inputs for Initial Investment, Monthly SIP, Annual Return Rate, and Tenure.
- **Dynamic Data Visualization**: A responsive stacked bar chart visualizing *Total Invested* versus *Returns Earned* over the investment timeline.
- **Inflation Adjuster**: A built-in toggle that discounts future values by a 3% annual inflation rate, showing the real purchasing power in today's money.
- **Premium UI/UX**: Designed with a sleek dark theme, glassmorphism effects, smooth micro-animations, and responsive layout.
- **Production Ready**: Fully static, requiring no build step or backend. It can be deployed instantly to any static hosting provider.

## Tech Stack

- **HTML5**: Semantic structure and SEO-friendly tags.
- **CSS3**: Vanilla CSS utilizing variables, flexbox, gradients, and custom slider styling.
- **JavaScript (ES6)**: Handles complex financial calculations and DOM manipulations efficiently.
- **Chart.js**: Utilized via CDN for beautiful, interactive charting.

## Local Development

Since this is a static site without a build step, you can run it locally with any simple HTTP server:

```bash
# Using Python
python -m http.server 8000

# Using Node (npx)
npx serve .
```

Then visit `http://localhost:8000` in your browser.

## Deployment

This project is completely production-ready. You can deploy it easily to any static hosting service for free:

### Deploy to GitHub Pages
1. Push this repository to GitHub.
2. Go to your repository **Settings** > **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `master` or `main` branch and click **Save**.
5. Your site will be live in a few minutes!

### Deploy to Vercel / Netlify
1. Log in to Vercel or Netlify.
2. Click **Add New Project** or **Import from Git**.
3. Select this repository.
4. Leave build commands blank (since it's a Vanilla JS static site).
5. Click **Deploy**.

## License

MIT License
