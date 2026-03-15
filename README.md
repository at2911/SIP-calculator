# 💰 Goal-Based Investment Planner (SIP Calculator)

A modern **Goal-Based Investment Planning Dashboard** built with **Next.js** that helps users estimate the **monthly SIP (Systematic Investment Plan)** required to achieve financial goals.

The calculator considers **inflation, expected investment returns, and investment duration**, and provides **interactive charts, scenario comparisons, and intelligent financial insights** to help users better understand long-term investing.

---

# 🚀 Features

## 🎯 Goal-Based Investment Planning

Users can select different financial goals such as:

* 🏠 Buy a House
* 🎓 Education
* 🚗 Buy a Car
* ✈ Travel
* 💍 Wedding
* 🎯 Custom Goal

The calculator estimates the **monthly SIP required** to achieve the selected goal.

---

## 📊 Investment Dashboard

Displays key financial metrics:

* Monthly SIP required
* Future goal value
* Total invested capital
* Expected investment returns

All values update **dynamically based on user inputs**.

---

## 📈 Interactive Data Visualizations

### Investment Growth Chart

Shows how investments grow over time through compounding.

### Invested vs Returns Breakdown

Bar chart comparing **total invested capital vs generated returns**.

### Capital vs Returns Pie Chart

Visual representation of **portfolio composition**.

These visualizations help users better understand **investment growth and compounding effects**.

---

## ⚖ Scenario Comparison

Compare SIP requirements under different expected return scenarios:

| Scenario     | Expected Return |
| ------------ | --------------- |
| Conservative | 8%              |
| Moderate     | 10%             |
| Aggressive   | 12%             |

This helps users understand how **different return assumptions affect investment requirements**.

---

## 🧠 Smart Investment Advice

The application generates **dynamic insights** based on the user’s inputs, including:

* Impact of inflation on goal cost
* Benefits of compounding
* SIP optimization suggestions
* Return sensitivity comparisons

These insights update automatically when inputs change.

---

## 📉 Financial Insights

Additional analytics help users understand their investment plan:

* Percentage of goal funded by investments vs returns
* Estimated contribution from compounding
* Savings achieved with higher expected returns

---

## ⚠ Disclaimer

This calculator is for **educational and informational purposes only** and should not be considered financial advice.

Investment returns are estimates based on assumptions about inflation and expected returns.

---

# 🛠 Tech Stack

* **Next.js (App Router)**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Recharts (Data Visualization)**
* **shadcn/ui Components**

---

# 📂 Project Structure

```text id="gys0g1"
SIP-calculator
│
├── app/                         # Next.js App Router
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                 # Main application page
│
├── components/                  # Feature components
│   ├── Charts.tsx
│   ├── CostOfDelayCalculator.tsx
│   ├── Disclaimer.tsx
│   ├── FinancialInsights.tsx
│   ├── GoalAchievementStatus.tsx
│   ├── GoalSelection.tsx
│   ├── Header.tsx
│   ├── InputControls.tsx
│   ├── InvestmentCalculator.tsx
│   ├── ResultsSummary.tsx
│   ├── ScenarioComparison.tsx
│   ├── SmartAdvice.tsx
│   ├── theme-provider.tsx
│   │
│   └── ui/                      # Reusable UI components
│
├── hooks/                       # Custom React hooks
│   ├── use-mobile.ts
│   └── use-toast.ts
│
├── lib/                         # Core business logic
│   ├── calculations.ts
│   ├── constants.ts
│   ├── types.ts
│   └── utils.ts
│
├── public/                      # Static assets
│
├── styles/
│   └── globals.css
│
├── package.json
├── next.config.mjs
└── README.md
```

---

# ⚙ Installation

Clone the repository:

```bash id="s4m0y7"
git clone https://github.com/your-username/SIP-calculator.git
cd SIP-calculator
```

Install dependencies:

```bash id="7swgqq"
npm install
```

Run the development server:

```bash id="2u7b24"
npm run dev
```

Open the application in your browser:

```id="2l2d53"
http://localhost:3000
```

---

# 🌐 Deployment

This project can be deployed easily using **Vercel**.

Push the repository to GitHub and import it into Vercel for automatic deployment.

---

# 📌 Future Improvements

Possible enhancements:

* Goal achievement probability indicator
* Advanced inflation modeling
* AI-driven financial insights
* Portfolio allocation recommendations
* Personalized investment strategies

---

# ⭐ Support

If you found this project helpful, consider giving the repository a **star ⭐**.
