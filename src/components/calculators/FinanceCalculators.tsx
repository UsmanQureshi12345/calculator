import { useState, useMemo, useEffect } from 'react';
import { Calculator, DollarSign, TrendingUp, Calendar, Percent, Landmark, Wallet, PieChart, Shield, History, ArrowRightLeft, CreditCard, UserCheck, AlertTriangle } from 'lucide-react';

type FinanceMode = 'mortgage' | 'loan' | 'car-loan' | 'investment' | 'simple-interest' | 'compound-interest' | 'roi' | 'savings-goal' | 'retirement' | '401k' | 'cd-ladder' | 'lease-vs-buy' | 'present-value' | 'future-value' | 'annuity-payout' | 'credit-card-payoff' | 'student-loan-refinance' | 'debt-consolidation' | 'net-worth' | 'inflation' | 'currency-converter' | 'stock-profit' | 'dividend-yield' | 'black-scholes-option' | 'crypto-profit' | 'budget-planner' | 'emergency-fund' | 'home-equity-loan' | 'title-loan' | 'personal-loan' | 'small-business-loan' | 'apr' | 'effective-rate' | 'capital-gains' | 'estate-tax' | 'property-tax' | 'wealth-projection' | 'portfolio-diversification' | 'risk-tolerance' | 'mortgage-points' | 'heloc' | 'reverse-mortgage' | 'payday-loan' | 'salary-to-hourly' | 'hourly-to-salary' | 'take-home-pay' | 'freelance-tax' | 'expense-tracker' | 'cost-of-living' | 'rent-vs-buy' | 'social-security' | 'inheritance-tax' | 'gift-tax' | 'luxury-tax';

interface FinanceCalculatorsProps {
  initialMode?: FinanceMode;
}

export default function FinanceCalculators({ initialMode = 'mortgage' }: FinanceCalculatorsProps) {
  const [mode, setMode] = useState<FinanceMode>(initialMode);

  useEffect(() => {
    setMode(initialMode);
    // Set sensible defaults for specific modes
    if (initialMode === 'credit-card-payoff') {
      setPrincipal('5000');
      setRate('18.99');
      setMonthlyPaymentInput('200');
    } else if (initialMode === 'student-loan-refinance') {
      setPrincipal('50000');
      setCurrentMonthlyPayment('575');
      setCurrentInterestRate('6.8');
      setRate('4.5');
      setTerm('10');
    } else if (initialMode === 'debt-consolidation') {
      setPrincipal('25000');
      setCurrentMonthlyPayment('850');
      setCurrentInterestRate('15.0');
      setRate('8.5');
      setTerm('5');
    } else if (initialMode === 'black-scholes-option') {
      setSharePrice('150');
      setStrikePrice('155');
      setVolatility('25');
      setRate('5.0');
      setTerm('0.5'); // years
    } else if (initialMode === 'crypto-profit') {
      setCryptoBuyPrice('60000');
      setCryptoSellPrice('75000');
      setCryptoAmount('0.1');
      setCryptoFees('25');
    } else if (initialMode === 'budget-planner') {
      setMonthlyIncome('5000');
      setHousingCost('1800');
      setFoodCost('600');
      setTransportCost('400');
      setUtilityCost('300');
    } else if (initialMode === 'small-business-loan') {
      setPrincipal('100000');
      setRate('8.5');
      setTerm('5');
    } else if (initialMode === 'home-equity-loan') {
      setPropertyValue('450000');
      setPrincipal('100000'); // loan amount
      setRate('7.2');
      setTerm('15');
      setDownPayment('250000'); // current mortgage balance
    } else if (initialMode === 'wealth-projection') {
      setAssets('50000');
      setContributions('1000');
      setRate('8.0');
      setTerm('20');
    } else if (initialMode === 'cost-of-living') {
      setMonthlyIncome('5000'); // current salary
      setPrincipal('100'); // current index
      setRate('125'); // target index (re-using rate field for target index to avoid adding too many states)
    } else if (initialMode === 'social-security') {
      setCurrentAge('45');
      setRetirementAge('67');
      setMonthlyIncome('75000'); // Annual salary
    } else if (initialMode === 'mortgage') {
      setPrincipal('300000');
      setRate('6.5');
      setTerm('30');
    }
  }, [initialMode]);
  
  // Common states
  const [principal, setPrincipal] = useState('300000');
  const [rate, setRate] = useState('5.5');
  const [term, setTerm] = useState('30');
  const [downPayment, setDownPayment] = useState('60000');
  const [frequency, setFrequency] = useState('12'); // compounds per year
  const [contributions, setContributions] = useState('0');
  const [contributionFreq, setContributionFreq] = useState('12');
  const [tradeIn, setTradeIn] = useState('0');
  const [salesTax, setSalesTax] = useState('7');
  const [roiGain, setRoiGain] = useState('1500');
  const [roiCost, setRoiCost] = useState('1000');
  const [targetAmount, setTargetAmount] = useState('50000');
  const [currentAge, setCurrentAge] = useState('30');
  const [retirementAge, setRetirementAge] = useState('65');
  const [withdrawalRate, setWithdrawalRate] = useState('4');
  const [employerMatch, setEmployerMatch] = useState('50');
  const [residualValue, setResidualValue] = useState('15000');
  const [monthlyLease, setMonthlyLease] = useState('400');

  // New States for Debt & Investment
  const [monthlyPayment, setMonthlyPaymentInput] = useState('500');
  const [creditLimit, setCreditLimit] = useState('10000');
  const [assets, setAssets] = useState('500000');
  const [liabilities, setLiabilities] = useState('200000');
  const [inflationRate, setInflationRate] = useState('3');
  const [sharePrice, setSharePrice] = useState('150');
  const [buyPrice, setBuyPrice] = useState('100');
  const [shares, setShares] = useState('10');
  const [dividendPerShare, setDividendPerShare] = useState('5');
  const [exchangeRate, setExchangeRate] = useState('0.92'); // EUR/USD as default example
  const [currencyAmount, setCurrencyAmount] = useState('100');

  // New States for Options and Budget
  const [volatility, setVolatility] = useState('20');
  const [strikePrice, setStrikePrice] = useState('145');
  const [monthlyIncome, setMonthlyIncome] = useState('5000');
  const [housingCost, setHousingCost] = useState('1500');
  const [foodCost, setFoodCost] = useState('600');
  const [utilityCost, setUtilityCost] = useState('300');
  const [transportCost, setTransportCost] = useState('400');
  const [emergencyMonths, setEmergencyMonths] = useState('6');
  const [cryptoBuyPrice, setCryptoBuyPrice] = useState('40000');
  const [cryptoSellPrice, setCryptoSellPrice] = useState('45000');
  const [cryptoAmount, setCryptoAmount] = useState('0.5');
  const [cryptoFees, setCryptoFees] = useState('0');
  
  // Credit Card Payoff specific
  const [ccPayoffMode, setCcPayoffMode] = useState<'fixed-payment' | 'timeframe'>('fixed-payment');
  const [payoffMonths, setPayoffMonths] = useState('12');

  // Even Newer States for Tax & Diversification
  const [fees, setFees] = useState('5000'); // for APR
  const [taxRate, setTaxRate] = useState('15'); // capital gains
  const [holdingPeriod, setHoldingPeriod] = useState('1'); // years
  const [propertyValue, setPropertyValue] = useState('400000');
  const [stockWeight, setStockWeight] = useState('60');
  const [bondWeight, setBondWeight] = useState('30');
  const [cashWeight, setCashWeight] = useState('10');
  const [riskAnswers, setRiskAnswers] = useState<number[]>([0, 0, 0, 0, 0]);

  // States for the missing calculators
  const [points, setPoints] = useState('1');
  const [newRate, setNewRate] = useState('5.0');
  const [homeValue, setHomeValue] = useState('450000');
  const [maxLTV, setMaxLTV] = useState('80');
  const [borrowerAge, setBorrowerAge] = useState('65');
  const [loanFee, setLoanFee] = useState('15'); // for payday loan ($15 per $100)
  const [days, setDays] = useState('14'); // for payday loan
  const [annualSalary, setAnnualSalary] = useState('60000');
  const [hourlyRate, setHourlyRate] = useState('30');
  const [hoursPerWeek, setHoursPerWeek] = useState('40');
  const [weeksPerYear, setWeeksPerYear] = useState('52');
  const [businessExpenses, setBusinessExpenses] = useState('5000');
  
  // New States
  const [monthlyRent, setMonthlyRent] = useState('2000');
  const [rentIncrease, setRentIncrease] = useState('3');
  const [propertyAppreciation, setPropertyAppreciation] = useState('4');
  const [maintenance, setMaintenance] = useState('1'); // % of home value
  const [colIndex1, setColIndex1] = useState('100');
  const [colIndex2, setColIndex2] = useState('120');
  const [giftExemption, setGiftExemption] = useState('17000');
  const [luxuryThreshold, setLuxuryThreshold] = useState('100000');
  const [luxuryRate, setLuxuryRate] = useState('10');

  // Refinance comparison states
  const [currentMonthlyPayment, setCurrentMonthlyPayment] = useState('600');
  const [currentInterestRate, setCurrentInterestRate] = useState('7.5');
  
  const results = useMemo(() => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(term);
    const D = parseFloat(downPayment) || 0;
    const C = parseFloat(contributions) || 0;
    const n = parseInt(frequency) || 12;
    const cf = parseInt(contributionFreq) || 12;

    switch (mode) {
      case 'mortgage':
      case 'loan':
      case 'car-loan': {
        let loanAmount = P - D;
        if (mode === 'car-loan') {
          const ti = parseFloat(tradeIn) || 0;
          const tax = parseFloat(salesTax) / 100;
          loanAmount = (P - ti) * (1 + tax) - D;
        }
        
        if (isNaN(loanAmount) || isNaN(r) || isNaN(t) || loanAmount <= 0) return null;
        
        const monthlyRate = r / 12;
        const totalMonths = t * 12;
        
        if (monthlyRate === 0) {
           const payment = loanAmount / totalMonths;
           return {
             monthlyPayment: payment,
             totalPayment: loanAmount,
             totalInterest: 0,
             loanAmount
           };
        }

        const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
        const totalPayment = monthlyPayment * totalMonths;
        const totalInterest = totalPayment - loanAmount;
        
        // Amortization Schedule
        const schedule = [];
        let balance = loanAmount;
        for (let i = 1; i <= Math.min(totalMonths, 360); i++) {
          const interest = balance * monthlyRate;
          const principalPaid = monthlyPayment - interest;
          balance -= principalPaid;
          if (i % 12 === 0 || i === 1) {
            schedule.push({
              period: i === 1 ? 'Month 1' : `Year ${i / 12}`,
              principal: principalPaid,
              interest: interest,
              balance: Math.max(0, balance)
            });
          }
        }

        return {
          monthlyPayment,
          totalPayment,
          totalInterest,
          loanAmount,
          schedule
        };
      }
      
      case 'investment':
      case 'compound-interest': {
        if (isNaN(P) || isNaN(r) || isNaN(t)) return null;
        
        // Future Value of single sum: P * (1 + r/n)^(nt)
        // Future Value of annuity: C * [((1 + r/n)^(nt) - 1) / (r/n)]
        const nt = t * n;
        const periodicRate = r / n;
        
        const fvPrincipal = P * Math.pow(1 + periodicRate, nt);
        
        let fvContributions = 0;
        if (C > 0) {
          const annuityRate = r / cf;
          const totalPeriods = t * cf;
          if (annuityRate === 0) {
            fvContributions = C * totalPeriods;
          } else {
            fvContributions = C * (Math.pow(1 + annuityRate, totalPeriods) - 1) / annuityRate;
          }
        }
        
        const totalValue = fvPrincipal + fvContributions;
        const totalInvested = P + (C * t * cf);
        const totalInterest = totalValue - totalInvested;
        
        return {
          finalBalance: totalValue,
          totalInvested,
          totalInterest,
          formula: mode === 'compound-interest' ? 'A = P(1 + r/n)^(nt)' : 'FV'
        };
      }
      
      case 'simple-interest': {
        if (isNaN(P) || isNaN(r) || isNaN(t)) return null;
        const interest = P * r * t;
        return {
          interest,
          totalValue: P + interest,
          formula: 'I = Prt'
        };
      }
      
      case 'roi': {
        const gain = parseFloat(roiGain);
        const cost = parseFloat(roiCost);
        if (isNaN(gain) || isNaN(cost) || cost === 0) return null;
        const roi = ((gain - cost) / cost) * 100;
        return {
          roi,
          profit: gain - cost,
          ratio: gain / cost
        };
      }

      case 'cd-ladder': {
        const rungs = parseInt(term);
        if (isNaN(P) || isNaN(r) || isNaN(rungs) || rungs <= 0) return null;
        
        const amountPerRung = P / rungs;
        const annualInterest = P * r;
        const totalInterestOverCycle = (P * r * (rungs + 1)) / 2;

        const schedule = [];
        for (let j = 1; j <= rungs; j++) {
          schedule.push({
            period: `Year ${j}`,
            maturityAmount: amountPerRung * Math.pow(1 + r, j),
            interest: amountPerRung * (Math.pow(1 + r, j) - 1)
          });
        }

        return {
          annualInterest,
          amountPerRung,
          totalInterestOverCycle,
          schedule
        };
      }

      case 'savings-goal': {
        const target = parseFloat(targetAmount);
        if (isNaN(P) || isNaN(r) || isNaN(t) || isNaN(target) || target <= P) return null;
        // P * (1+r/n)^(nt) + C * [((1+r/n)^(nt) - 1)/(r/n)] = target
        // Solve for C
        const nt = t * n;
        const i = r / n;
        const futureValueOfPrincipal = P * Math.pow(1 + i, nt);
        const amountNeededFromContributions = target - futureValueOfPrincipal;
        if (amountNeededFromContributions <= 0) return { monthlyContribution: 0, totalInvested: P, totalInterest: 0 };
        
        const monthlyContribution = i === 0 
          ? amountNeededFromContributions / nt 
          : amountNeededFromContributions * i / (Math.pow(1 + i, nt) - 1);
        return {
          monthlyContribution,
          totalInvested: P + (monthlyContribution * nt),
          totalInterest: target - (P + (monthlyContribution * nt)),
          targetAmount: target
        };
      }

      case 'retirement': {
        const cAge = parseInt(currentAge);
        const rAge = parseInt(retirementAge);
        const yearsToRetirement = rAge - cAge;
        if (isNaN(P) || isNaN(r) || yearsToRetirement <= 0) return null;
        
        const nt = yearsToRetirement * n;
        const i = r / n;
        const fv = P * Math.pow(1 + i, nt) + (C * (Math.pow(1 + i, nt) - 1) / i);
        
        const annualWithdrawal = fv * (parseFloat(withdrawalRate) / 100);
        return {
          nestEgg: fv,
          annualIncome: annualWithdrawal,
          monthlyIncome: annualWithdrawal / 12,
          yearsToRetirement
        };
      }

      case '401k': {
        // Assume contribution is per month
        const match = parseFloat(employerMatch) / 100;
        const effectiveContribution = C * (1 + match);
        if (isNaN(P) || isNaN(r) || isNaN(t)) return null;
        
        const nt = t * 12;
        const i = r / 12;
        const fv = P * Math.pow(1 + i, nt) + (effectiveContribution * (Math.pow(1 + i, nt) - 1) / i);
        
        return {
          finalBalance: fv,
          totalContributions: C * nt,
          employerContributions: (C * match) * nt,
          totalInvested: P + (C * nt) + (C * match * nt)
        };
      }

      case 'present-value': {
        if (isNaN(P) || isNaN(r) || isNaN(t)) return null;
        // P is future value here
        const pv = P / Math.pow(1 + r / n, t * n);
        return {
          presentValue: pv,
          totalInterest: P - pv
        };
      }

      case 'future-value': {
        if (isNaN(P) || isNaN(r) || isNaN(t)) return null;
        const fv = P * Math.pow(1 + r / n, t * n) + (C * (Math.pow(1 + r / n, t * n) - 1) / (r / n));
        return {
          futureValue: fv,
          totalInterest: fv - (P + C * t * n)
        };
      }

      case 'annuity-payout': {
        if (isNaN(P) || isNaN(r) || isNaN(t)) return null;
        // P is lump sum. solving for monthly payout C.
        // P = C * [1 - (1+i)^-nt] / i
        const i = r / 12;
        const nt = t * 12;
        const payout = i === 0 ? P / nt : P * i / (1 - Math.pow(1 + i, -nt));
        return {
          monthlyPayout: payout,
          totalReceived: payout * nt,
          totalInterest: (payout * nt) - P
        };
      }
      
      case 'lease-vs-buy': {
        const price = P;
        const leaseTerm = t; // months
        const mLease = parseFloat(monthlyLease);
        const resValue = parseFloat(residualValue);
        
        // Cost to Buy (loan)
        const monthlyRate = r / 12;
        const buyPayment = (price * monthlyRate * Math.pow(1 + monthlyRate, leaseTerm)) / (Math.pow(1 + monthlyRate, leaseTerm) - 1);
        const totalBuyCost = (buyPayment * leaseTerm) - resValue; // subtracting residual as equity
        
        // Cost to Lease
        const totalLeaseCost = mLease * leaseTerm;
        
        return {
          buyMonthly: buyPayment,
          leaseMonthly: mLease,
          totalBuyCost,
          totalLeaseCost,
          saving: Math.abs(totalBuyCost - totalLeaseCost),
          recommendation: totalBuyCost < totalLeaseCost ? 'Buying' : 'Leasing'
        };
      }

      case 'credit-card-payoff': {
        const balance = P;
        if (isNaN(balance) || isNaN(r)) return null;

        if (ccPayoffMode === 'fixed-payment') {
          const mp = parseFloat(monthlyPayment);
          if (isNaN(mp)) return null;
          
          const monthlyRate = r / 12;
          if (mp <= balance * monthlyRate && balance > 0) {
            return {
              error: "Monthly payment is too low to cover interest. Increase payment to payoff debt."
            };
          }

          let currentBalance = balance;
          let totalInterest = 0;
          let months = 0;
          while (currentBalance > 0 && months < 1200) { // Limit to 100 years
            const interest = Math.max(0, currentBalance * monthlyRate);
            totalInterest += interest;
            currentBalance = currentBalance + interest - mp;
            months++;
          }

          if (months >= 1200) {
            return {
              error: "Payoff will take more than 100 years. Please increase your monthly payment to cover interest and principal."
            };
          }

          return {
            monthsToPayoff: months,
            totalInterest,
            totalPaid: balance + totalInterest,
            monthlyPayment: mp,
            payoffDate: new Date(new Date().setMonth(new Date().getMonth() + months))
          };
        } else {
          // Timeframe mode: Solve for Monthly Payment
          const months = parseFloat(payoffMonths);
          if (isNaN(months) || months <= 0) return null;
          
          const i = r / 12;
          if (i === 0) return { 
            monthlyPayment: balance / months, 
            totalInterest: 0, 
            totalPaid: balance, 
            monthsToPayoff: months,
            payoffDate: new Date(new Date().setMonth(new Date().getMonth() + months))
          };
          
          const mp = (balance * i * Math.pow(1 + i, months)) / (Math.pow(1 + i, months) - 1);
          return {
            monthlyPayment: mp,
            totalInterest: (mp * months) - balance,
            totalPaid: mp * months,
            monthsToPayoff: months,
            payoffDate: new Date(new Date().setMonth(new Date().getMonth() + months))
          };
        }
      }

      case 'net-worth': {
        const a = parseFloat(assets);
        const l = parseFloat(liabilities);
        if (isNaN(a) || isNaN(l)) return null;
        return {
          netWorth: a - l,
          ratio: l > 0 ? a / l : Infinity
        };
      }

      case 'inflation': {
        const infRate = parseFloat(inflationRate) / 100;
        if (isNaN(P) || isNaN(infRate) || isNaN(t)) return null;
        const futureValue = P * Math.pow(1 + infRate, t);
        const lossOfValue = futureValue - P;
        return {
          adjustedValue: futureValue,
          purchasingPower: P / Math.pow(1 + infRate, t),
          lossOfValue
        };
      }

      case 'currency-converter': {
        const amount = parseFloat(currencyAmount);
        const rateVal = parseFloat(exchangeRate);
        if (isNaN(amount) || isNaN(rateVal)) return null;
        return {
          convertedAmount: amount * rateVal
        };
      }

      case 'stock-profit': {
        const bPrice = parseFloat(buyPrice);
        const sPrice = parseFloat(sharePrice);
        const count = parseFloat(shares);
        if (isNaN(bPrice) || isNaN(sPrice) || isNaN(count)) return null;
        const profit = (sPrice - bPrice) * count;
        const roi = ((sPrice - bPrice) / bPrice) * 100;
        return {
          totalProfit: profit,
          roi,
          totalValue: sPrice * count
        };
      }

      case 'dividend-yield': {
        const price = parseFloat(sharePrice);
        const div = parseFloat(dividendPerShare);
        if (isNaN(price) || isNaN(div) || price === 0) return null;
        return {
          yield: (div / price) * 100,
          annualDividend: div
        };
      }

      case 'student-loan-refinance':
      case 'debt-consolidation': {
        const totalDebt = P;
        const newR = parseFloat(rate) / 100;
        const newT = t;
        const oldP = parseFloat(currentMonthlyPayment);
        
        if (isNaN(totalDebt) || isNaN(newR) || isNaN(newT)) return null;
        
        const i = newR / 12;
        const n_periods = newT * 12;
        const newMonthly = i === 0 ? totalDebt / n_periods : (totalDebt * i * Math.pow(1 + i, n_periods)) / (Math.pow(1 + i, n_periods) - 1);
        const totalNewCost = newMonthly * n_periods;
        const monthlySavings = !isNaN(oldP) ? oldP - newMonthly : 0;
        
        return {
          newMonthlyPayment: newMonthly,
          totalNewCost,
          totalDebt,
          monthlySavings,
          totalSavings: !isNaN(oldP) ? (oldP * n_periods) - totalNewCost : 0
        };
      }

      case 'home-equity-loan':
      case 'personal-loan':
      case 'small-business-loan': {
        const totalDebt = P;
        const newR = parseFloat(rate) / 100;
        const newT = t;
        
        if (isNaN(totalDebt) || isNaN(newR) || isNaN(newT)) return null;
        
        const i = newR / 12;
        const n_periods = newT * 12;
        const monthly = i === 0 ? totalDebt / n_periods : (totalDebt * i * Math.pow(1 + i, n_periods)) / (Math.pow(1 + i, n_periods) - 1);
        const totalCost = monthly * n_periods;
        const totalInterest = totalCost - totalDebt;
        
        return {
          monthlyPayment: monthly,
          totalPayment: totalCost,
          totalInterest,
          loanAmount: totalDebt
        };
      }

      case 'title-loan': {
        const totalDebt = P;
        const newR = parseFloat(rate) / 100;
        const n_periods = t; // months for title loan usually
        
        if (isNaN(totalDebt) || isNaN(newR) || isNaN(n_periods)) return null;
        
        const i = newR / 12;
        const monthly = i === 0 ? totalDebt / n_periods : (totalDebt * i * Math.pow(1 + i, n_periods)) / (Math.pow(1 + i, n_periods) - 1);
        return {
          monthlyPayment: monthly,
          totalPayment: monthly * n_periods,
          totalInterest: (monthly * n_periods) - totalDebt
        };
      }

      case 'black-scholes-option': {
        const S = P; // Stock Price
        const K = parseFloat(strikePrice); // Strike Price
        const T = t; // Time to maturity (years)
        const r_val = parseFloat(rate) / 100; // Risk-free rate
        const sigma = parseFloat(volatility) / 100; // Volatility
        
        if (isNaN(S) || isNaN(K) || isNaN(T) || isNaN(r_val) || isNaN(sigma) || T <= 0 || sigma <= 0) return null;

        const d1 = (Math.log(S / K) + (r_val + Math.pow(sigma, 2) / 2) * T) / (sigma * Math.sqrt(T));
        const d2 = d1 - sigma * Math.sqrt(T);

        const pdf = (x: number) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
        const cdf = (x: number) => {
          const t = 1 / (1 + 0.2316419 * Math.abs(x));
          const d = 0.3989423 * Math.exp(-x * x / 2);
          const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
          return x > 0 ? 1 - p : p;
        };

        const callPrice = S * cdf(d1) - K * Math.exp(-r_val * T) * cdf(d2);
        const putPrice = K * Math.exp(-r_val * T) * cdf(-d2) - S * cdf(-d1);

        // Greeks
        const deltaCall = cdf(d1);
        const deltaPut = deltaCall - 1;
        const gamma = pdf(d1) / (S * sigma * Math.sqrt(T));
        const vega = S * pdf(d1) * Math.sqrt(T);
        const thetaCall = -(S * pdf(d1) * sigma / (2 * Math.sqrt(T))) - r_val * K * Math.exp(-r_val * T) * cdf(d2);

        return {
          callPrice,
          putPrice,
          d1,
          d2,
          deltaCall,
          deltaPut,
          gamma,
          vega,
          thetaCall
        };
      }

      case 'crypto-profit': {
        const bp = parseFloat(cryptoBuyPrice);
        const sp = parseFloat(cryptoSellPrice);
        const amount = parseFloat(cryptoAmount);
        const f = parseFloat(cryptoFees) || 0;
        
        if (isNaN(bp) || isNaN(sp) || isNaN(amount)) return null;
        
        const initialCost = bp * amount;
        const totalSell = sp * amount;
        const profit = totalSell - initialCost - f;
        const roi = (profit / (initialCost + f)) * 100;
        
        return {
          totalProfit: profit,
          roi,
          totalValue: totalSell,
          breakEven: (initialCost + f) / amount
        };
      }

      case 'budget-planner': {
        const income = parseFloat(monthlyIncome);
        const housing = parseFloat(housingCost);
        const food = parseFloat(foodCost);
        const utilities = parseFloat(utilityCost);
        const transport = parseFloat(transportCost);
        const other = parseFloat(contributions); // repurposing contribution as "other expenses" for budget mode
        
        if (isNaN(income)) return null;
        const totalExpenses = housing + food + utilities + transport + other;
        const remaining = income - totalExpenses;
        
        return {
          totalExpenses,
          remaining,
          expenseRatio: (totalExpenses / income) * 100
        };
      }

      case 'emergency-fund': {
        const monthly = parseFloat(housingCost) + parseFloat(foodCost) + parseFloat(utilityCost) + parseFloat(transportCost) + parseFloat(contributions);
        const months = parseFloat(emergencyMonths);
        if (isNaN(monthly) || isNaN(months)) return null;
        return {
          targetFund: monthly * months,
          currentMonthlyExpenses: monthly
        };
      }

      case 'apr': {
        const f = parseFloat(fees);
        if (isNaN(P) || isNaN(r) || isNaN(t)) return null;
        const loanWithFees = P - f; // Net proceeds
        const monthlyPayment = (P * (r / 1200) * Math.pow(1 + r / 1200, t * 12)) / (Math.pow(1 + r / 1200, t * 12) - 1);
        
        // Solve for APR iteratively
        let low = 0, high = 1;
        for (let i = 0; i < 20; i++) {
          const mid = (low + high) / 2;
          const p = (mid / 12) * loanWithFees / (1 - Math.pow(1 + mid / 12, -t * 12));
          if (p < monthlyPayment) low = mid;
          else high = mid;
        }
        return {
          apr: low * 100,
          monthlyPayment
        };
      }

      case 'effective-rate': {
        const compounds = parseFloat(frequency);
        if (isNaN(r)) return null;
        const er = Math.pow(1 + (r / 100) / compounds, compounds) - 1;
        return {
          effectiveRate: er * 100
        };
      }

      case 'capital-gains': {
        const buy = parseFloat(buyPrice);
        const sell = parseFloat(sharePrice);
        const count = parseFloat(shares);
        const tr = parseFloat(taxRate) / 100;
        if (isNaN(buy) || isNaN(sell) || isNaN(count)) return null;
        const profit = (sell - buy) * count;
        const tax = profit > 0 ? profit * tr : 0;
        return {
          grossProfit: profit,
          taxAmount: tax,
          netProfit: profit - tax
        };
      }

      case 'estate-tax': {
         // Very simplified estate tax model
         const estateValue = parseFloat(assets);
         const exclusion = 12920000; // 2023 Federal exclusion
         const taxable = Math.max(0, estateValue - exclusion);
         const tax = taxable * 0.40; // 40% top rate
         return {
           taxableEstate: taxable,
           estimatedTax: tax,
           netToHeirs: estateValue - tax
         };
      }

      case 'property-tax': {
        const val = parseFloat(propertyValue);
        const tr = parseFloat(rate); // reuse rate as millage or percentage
        if (isNaN(val) || isNaN(tr)) return null;
        const tax = val * (tr / 100);
        return {
          annualTax: tax,
          monthlyTax: tax / 12
        };
      }

      case 'wealth-projection': {
        if (isNaN(P) || isNaN(r) || isNaN(t)) return null;
        const n_periods = t * 12;
        const i = r / 1200;
        const fv = P * Math.pow(1 + i, n_periods) + (parseFloat(contributions) * (Math.pow(1 + i, n_periods) - 1) / i);
        return {
          futureWealth: fv,
          totalContributions: parseFloat(contributions) * n_periods
        };
      }

      case 'portfolio-diversification': {
        const s = parseFloat(stockWeight);
        const b = parseFloat(bondWeight);
        const c = parseFloat(cashWeight);
        const total = s + b + c;
        // Basic score based on balance
        const balanceScore = 100 - Math.min(100, Math.abs(60 - s) + Math.abs(30 - b) + Math.abs(10 - c));
        return {
          score: balanceScore,
          totalWeight: total
        };
      }

      case 'risk-tolerance': {
        const score = riskAnswers.reduce((a, b) => a + b, 0);
        let profile = 'Aggressive';
        if (score < 10) profile = 'Conservative';
        else if (score < 20) profile = 'Moderate';
        return {
          score,
          profile
        };
      }

      case 'mortgage-points': {
        const loanAmount = P;
        const baseRate = parseFloat(rate) / 100;
        const discountPoints = parseFloat(points);
        const rateReductionPerPoint = 0.0025; // standard 0.25% per point
        const reducedRate = baseRate - (discountPoints * rateReductionPerPoint);
        const loanTermMonths = t * 12;

        const baseMonthly = (loanAmount * (baseRate / 12) * Math.pow(1 + baseRate / 12, loanTermMonths)) / (Math.pow(1 + baseRate / 12, loanTermMonths) - 1);
        const reducedMonthly = (loanAmount * (reducedRate / 12) * Math.pow(1 + reducedRate / 12, loanTermMonths)) / (Math.pow(1 + reducedRate / 12, loanTermMonths) - 1);
        
        const pointCost = loanAmount * (discountPoints / 100);
        const monthlySavings = baseMonthly - reducedMonthly;
        const breakEvenMonths = pointCost / monthlySavings;

        return {
          pointCost,
          monthlySavings,
          breakEvenMonths,
          totalSavings: (monthlySavings * loanTermMonths) - pointCost
        };
      }

      case 'heloc': {
        const val = parseFloat(homeValue);
        const ltv = parseFloat(maxLTV) / 100;
        const balance = P;
        const available = Math.max(0, (val * ltv) - balance);
        return {
          availableCredit: available,
          totalEquity: val - balance,
          ltvRatio: (balance / val) * 100
        };
      }

      case 'reverse-mortgage': {
        const val = parseFloat(homeValue);
        const age = parseInt(borrowerAge);
        // extremely simplified principal limit factor
        const plf = Math.max(0, (age - 62) * 0.01 + 0.4); 
        const principalLimit = val * plf;
        return {
          estimatedLumpSum: principalLimit,
          ageRequirementMet: age >= 62
        };
      }

      case 'payday-loan': {
        const loan = P;
        const fee = parseFloat(loanFee); // fee per $100
        const loanDays = parseFloat(days);
        const totalFee = (loan / 100) * fee;
        const apr = (totalFee / loan) * (365 / loanDays) * 100;
        return {
          totalCost: totalFee,
          apr,
          totalRepayment: loan + totalFee
        };
      }

      case 'salary-to-hourly': {
        const salary = parseFloat(annualSalary);
        const hpw = parseFloat(hoursPerWeek);
        const wpy = parseFloat(weeksPerYear);
        const hourly = salary / (hpw * wpy);
        return {
          hourlyRate: hourly,
          dailyRate: hourly * 8,
          weeklyRate: salary / wpy
        };
      }

      case 'hourly-to-salary': {
        const hourly = parseFloat(hourlyRate);
        const hpw = parseFloat(hoursPerWeek);
        const wpy = parseFloat(weeksPerYear);
        const salary = hourly * hpw * wpy;
        return {
          annualSalary: salary,
          monthlySalary: salary / 12,
          weeklySalary: salary / wpy
        };
      }

      case 'take-home-pay': {
        const salary = parseFloat(annualSalary);
        // very simplified tax model
        const fedTax = salary * 0.15;
        const fica = salary * 0.0765;
        const stateTax = salary * 0.05;
        const totalTax = fedTax + fica + stateTax;
        return {
          takeHomeAnnual: salary - totalTax,
          takeHomeMonthly: (salary - totalTax) / 12,
          takeHomeWeekly: (salary - totalTax) / 52,
          totalTax
        };
      }

      case 'freelance-tax': {
        const income = parseFloat(annualSalary); // gross income
        const exp = parseFloat(businessExpenses);
        const netProfit = Math.max(0, income - exp);
        const seTax = netProfit * 0.153;
        const incomeTax = netProfit * 0.12;
        return {
          estimatedTaxDue: seTax + incomeTax,
          netAfterTax: netProfit - (seTax + incomeTax),
          taxPercentage: ((seTax + incomeTax) / income) * 100
        };
      }

      case 'expense-tracker': {
        const income = P;
        const totalExpenses = C;
        const savings = income - totalExpenses;
        const savingsRate = (savings / income) * 100;
        return {
          savings,
          savingsRate,
          monthlySavings: savings / 12,
          yearlySavings: savings
        };
      }

      case 'cost-of-living': {
        const salary = P;
        const idx1 = parseFloat(colIndex1);
        const idx2 = parseFloat(colIndex2);
        const requiredInCity2 = (salary / idx1) * idx2;
        const difference = requiredInCity2 - salary;
        const percentage = (difference / salary) * 100;
        return {
          requiredInCity2,
          difference,
          percentage
        };
      }

      case 'rent-vs-buy': {
        const years = t;
        const homeValue = P;
        const monthlyRentPayment = parseFloat(monthlyRent);
        const rIncrease = parseFloat(rentIncrease) / 100;
        const appreciation = parseFloat(propertyAppreciation) / 100;
        const maint = (parseFloat(maintenance) / 100) * homeValue;

        // Simplified Rent Cost
        let totalRent = 0;
        let currentRent = monthlyRentPayment;
        for (let i = 0; i < years; i++) {
          totalRent += currentRent * 12;
          currentRent *= (1 + rIncrease);
        }

        // Simplified Buy Cost (excluding mortgage for simplicity, or just use principal as cash purchase)
        // If we want a better one, we'd need mortgage math, but let's keep it simple for now.
        const futureValue = homeValue * Math.pow(1 + appreciation, years);
        const totalMaint = maint * years;
        const buyProfit = (futureValue - homeValue) - totalMaint;

        return {
          totalRent,
          futureValue,
          buyProfit,
          rentVsBuyDiff: totalRent + buyProfit // Positive numbers favor buying
        };
      }

      case 'social-security': {
        const salary = parseFloat(annualSalary);
        const rAge = parseInt(retirementAge);
        // Very rough heuristic for US Social Security
        // Max benefit is around $4500, average is around $1800
        const bendPoint1 = 0.9 * Math.min(salary / 12, 1115);
        const bendPoint2 = 0.32 * Math.max(0, Math.min(salary / 12 - 1115, 6721 - 1115));
        const bendPoint3 = 0.15 * Math.max(0, salary / 12 - 6721);
        let pia = bendPoint1 + bendPoint2 + bendPoint3;
        
        // Age adjustment (Full retirement age assumed 67)
        const yearsDiff = rAge - 67;
        if (yearsDiff < 0) {
          pia *= (1 + (yearsDiff * 0.0667)); // Reduced for early retirement
        } else {
          pia *= (1 + (yearsDiff * 0.08)); // Increased for late retirement
        }

        return {
          monthlyBenefit: pia,
          annualBenefit: pia * 12,
          fullRetirementAge: 67
        };
      }

      case 'inheritance-tax': {
        const inheritance = P;
        // Simplified: 18% over an exemption
        const exemption = 100000;
        const taxable = Math.max(0, inheritance - exemption);
        const taxVal = taxable * 0.18;
        return {
          taxDue: taxVal,
          netInheritance: inheritance - taxVal,
          effectiveRate: (taxVal / inheritance) * 100
        };
      }

      case 'gift-tax': {
        const gift = P;
        const exemption = parseFloat(giftExemption);
        const taxable = Math.max(0, gift - exemption);
        const taxVal = taxable * 0.18; // simplified rate
        return {
          taxDue: taxVal,
          taxableAmount: taxable,
          netGift: gift - taxVal
        };
      }

      case 'luxury-tax': {
        const price = P;
        const threshold = parseFloat(luxuryThreshold);
        const lRate = parseFloat(luxuryRate) / 100;
        const taxable = Math.max(0, price - threshold);
        const taxVal = taxable * lRate;
        return {
          taxDue: taxVal,
          totalPrice: price + taxVal,
          taxableAmount: taxable
        };
      }
      
      default: return null;
    }
  }, [mode, principal, rate, term, downPayment, contributions, frequency, contributionFreq, tradeIn, salesTax, roiGain, roiCost, points, homeValue, maxLTV, borrowerAge, loanFee, days, annualSalary, hourlyRate, hoursPerWeek, weeksPerYear, businessExpenses, monthlyRent, rentIncrease, propertyAppreciation, maintenance, colIndex1, colIndex2, currentAge, retirementAge, giftExemption, luxuryThreshold, luxuryRate, monthlyPayment, creditLimit, assets, liabilities, inflationRate, sharePrice, buyPrice, shares, dividendPerShare, exchangeRate, currencyAmount, volatility, strikePrice, monthlyIncome, housingCost, foodCost, utilityCost, transportCost, emergencyMonths, cryptoBuyPrice, cryptoSellPrice, cryptoAmount, fees, taxRate, holdingPeriod, propertyValue, stockWeight, bondWeight, cashWeight, riskAnswers, currentMonthlyPayment, currentInterestRate, cryptoFees, ccPayoffMode, payoffMonths, targetAmount, withdrawalRate, employerMatch, residualValue, monthlyLease, newRate]);

  const formatCurrency = (val: any) => {
    const num = typeof val === 'number' ? val : parseFloat(val);
    if (isNaN(num)) return '$0.00';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
  };

  const CATEGORIES = [
    { title: 'Essential', items: [
      { id: 'mortgage', label: 'Mortgage', icon: Landmark },
      { id: 'loan', label: 'Basic Loan', icon: DollarSign },
      { id: 'car-loan', label: 'Car Loan', icon: Calculator },
      { id: 'budget-planner', label: 'Budget Planner', icon: Wallet },
      { id: 'savings-goal', label: 'Savings Goal', icon: TrendingUp },
      { id: 'net-worth', label: 'Net Worth', icon: Landmark },
    ]},
    { title: 'Tax & Estimates', items: [
      { id: 'capital-gains', label: 'Cap. Gains', icon: Percent },
      { id: 'social-security', label: 'Social Security', icon: UserCheck },
      { id: 'inheritance-tax', label: 'Inheritance Tax', icon: Landmark },
      { id: 'estate-tax', label: 'Estate Tax', icon: Landmark },
      { id: 'property-tax', label: 'Property Tax', icon: Landmark },
      { id: 'freelance-tax', label: 'Freelance Tax', icon: Calculator },
      { id: 'gift-tax', label: 'Gift Tax', icon: DollarSign },
    ]},
    { title: 'Investment & Stocks', items: [
      { id: 'investment', label: 'Investment', icon: TrendingUp },
      { id: 'stock-profit', label: 'Stock Profit', icon: TrendingUp },
      { id: 'crypto-profit', label: 'Crypto Profit', icon: Wallet },
      { id: 'dividend-yield', label: 'Div. Yield', icon: Percent },
      { id: 'black-scholes-option', label: 'Option Pricing', icon: Calculator },
      { id: 'roi', label: 'ROI Calc', icon: TrendingUp },
      { id: 'wealth-projection', label: 'Wealth Growth', icon: TrendingUp },
      { id: 'portfolio-diversification', label: 'Portfolio Divers.', icon: PieChart },
      { id: 'risk-tolerance', label: 'Risk Quiz', icon: Shield },
    ]},
    { title: 'Home & Life', items: [
      { id: 'cost-of-living', label: 'Cost of Living', icon: History },
      { id: 'rent-vs-buy', label: 'Rent vs Buy', icon: ArrowRightLeft },
      { id: 'heloc', label: 'HELOC', icon: Landmark },
      { id: 'home-equity-loan', label: 'Home Equity', icon: Landmark },
      { id: 'reverse-mortgage', label: 'Reverse Mort.', icon: Landmark },
      { id: 'mortgage-points', label: 'Mortgage Points', icon: Percent },
      { id: 'annuity-payout', label: 'Annuity Payout', icon: DollarSign },
    ]},
    { title: 'Debt & Credit', items: [
      { id: 'credit-card-payoff', label: 'CC Payoff', icon: CreditCard },
      { id: 'student-loan-refinance', label: 'Student Loan Refi', icon: Landmark },
      { id: 'debt-consolidation', label: 'Debt Cons.', icon: Landmark },
      { id: 'small-business-loan', label: 'Business Loan', icon: Landmark },
      { id: 'personal-loan', label: 'Personal Loan', icon: DollarSign },
      { id: 'apr', label: 'APR Calc', icon: Percent },
      { id: 'effective-rate', label: 'Effective Rate', icon: Percent },
      { id: 'payday-loan', label: 'Payday Loan', icon: AlertTriangle },
    ]}
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.title} className="space-y-2">
            <h4 className="text-[10px] uppercase font-black text-slate-400 tracking-widest pl-2">{cat.title}</h4>
            <div className="flex flex-wrap gap-2 p-1 bg-slate-900/5 rounded-2xl border border-slate-200/50">
              {cat.items.map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setMode(btn.id as FinanceMode)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    mode === btn.id 
                      ? 'bg-slate-900 text-white shadow-lg shadow-slate-200 scale-105' 
                      : 'text-slate-500 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {/* @ts-ignore */}
                  {btn.icon && <btn.icon size={12} />}
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-6">
          {mode === 'roi' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Amount Returned (Final Value)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input type="number" value={roiGain} onChange={e => setRoiGain(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-10 py-4 text-lg font-bold focus:border-slate-900 focus:bg-white outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Amount Invested (Initial Cost)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input type="number" value={roiCost} onChange={e => setRoiCost(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-10 py-4 text-lg font-bold focus:border-slate-900 focus:bg-white outline-none transition-all" />
                </div>
              </div>
            </>
          ) : mode === 'net-worth' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Total Assets</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input type="number" value={assets} onChange={e => setAssets(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-10 py-4 text-lg font-bold focus:border-slate-900 focus:bg-white outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Total Liabilities</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input type="number" value={liabilities} onChange={e => setLiabilities(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-10 py-4 text-lg font-bold focus:border-slate-900 focus:bg-white outline-none transition-all" />
                </div>
              </div>
            </>
          ) : mode === 'currency-converter' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Amount to Convert</label>
                <input type="number" value={currencyAmount} onChange={e => setCurrencyAmount(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Exchange Rate (1 Source = X Target)</label>
                <input type="number" step="0.0001" value={exchangeRate} onChange={e => setExchangeRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </>
          ) : mode === 'stock-profit' ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Buy Price</label>
                  <input type="number" value={buyPrice} onChange={e => setBuyPrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Sell/Current Price</label>
                  <input type="number" value={sharePrice} onChange={e => setSharePrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number of Shares</label>
                <input type="number" value={shares} onChange={e => setShares(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </>
          ) : mode === 'crypto-profit' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Buy Price</label>
                  <input type="number" value={cryptoBuyPrice} onChange={e => setCryptoBuyPrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Sell Price</label>
                  <input type="number" value={cryptoSellPrice} onChange={e => setCryptoSellPrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Amount of Coins</label>
                  <input type="number" step="0.00000001" value={cryptoAmount} onChange={e => setCryptoAmount(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Total Fees</label>
                  <input type="number" value={cryptoFees} onChange={e => setCryptoFees(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'black-scholes-option' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Stock Price (S)</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Strike Price (K)</label>
                <input type="number" value={strikePrice} onChange={e => setStrikePrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Volatility (%)</label>
                  <input type="number" value={volatility} onChange={e => setVolatility(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Time (Years)</label>
                  <input type="number" step="0.1" value={term} onChange={e => setTerm(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Risk-Free Rate (%)</label>
                <input type="number" step="0.01" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </>
          ) : mode === 'budget-planner' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Monthly Income</label>
                <input type="number" value={monthlyIncome} onChange={e => setMonthlyIncome(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Housing (Rent/Mortgage)</label>
                  <input type="number" value={housingCost} onChange={e => setHousingCost(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Groceries & Food</label>
                  <input type="number" value={foodCost} onChange={e => setFoodCost(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Utilities & Bills</label>
                  <input type="number" value={utilityCost} onChange={e => setUtilityCost(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Transportation</label>
                  <input type="number" value={transportCost} onChange={e => setTransportCost(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Personal & Other Expenses</label>
                <input type="number" value={contributions} onChange={e => setContributions(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </>
          ) : mode === 'emergency-fund' ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Housing</label>
                  <input type="number" value={housingCost} onChange={e => setHousingCost(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Food</label>
                  <input type="number" value={foodCost} onChange={e => setFoodCost(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Utilities</label>
                  <input type="number" value={utilityCost} onChange={e => setUtilityCost(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Other</label>
                  <input type="number" value={contributions} onChange={e => setContributions(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Goal (Months)</label>
                <input type="number" value={emergencyMonths} onChange={e => setEmergencyMonths(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </>
          ) : mode === 'risk-tolerance' ? (
            <div className="space-y-6">
              {[
                { label: 'Investment Goal', options: ['Preservation', 'Income', 'Growth', 'Speculation'] },
                { label: 'Time Horizon', options: ['< 2 Years', '2-5 Years', '5-10 Years', '10+ Years'] },
                { label: 'Risk Reaction', options: ['Sell All', 'Sell Some', 'Hold', 'Buy More'] },
              ].map((q, i) => (
                <div key={i}>
                  <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">{q.label}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => (
                      <button
                        key={opt}
                        onClick={() => {
                          const newAns = [...riskAnswers];
                          newAns[i] = optIdx * 5;
                          setRiskAnswers(newAns);
                        }}
                        className={`px-4 py-3 rounded-xl font-bold text-xs transition-all ${riskAnswers[i] === optIdx * 5 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : mode === 'portfolio-diversification' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Stocks Weight (%)</label>
                <input type="range" min="0" max="100" value={stockWeight} onChange={e => setStockWeight(e.target.value)} className="w-full accent-slate-900" />
                <div className="text-right font-bold font-mono">{stockWeight}%</div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Bonds Weight (%)</label>
                <input type="range" min="0" max="100" value={bondWeight} onChange={e => setBondWeight(e.target.value)} className="w-full accent-slate-900" />
                <div className="text-right font-bold font-mono">{bondWeight}%</div>
              </div>
               <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Cash Weight (%)</label>
                <input type="range" min="0" max="100" value={cashWeight} onChange={e => setCashWeight(e.target.value)} className="w-full accent-slate-900" />
                <div className="text-right font-bold font-mono">{cashWeight}%</div>
              </div>
            </div>
          ) : mode === 'wealth-projection' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Initial Investment</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Monthly Contribution</label>
                <input type="number" value={contributions} onChange={e => setContributions(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Avg Return (%)</label>
                  <input type="number" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Years</label>
                  <input type="number" value={term} onChange={e => setTerm(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'cd-ladder' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Total Investment</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Interest Rate (%)</label>
                  <input type="number" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Ladder Years (Rungs)</label>
                  <input type="number" value={term} onChange={e => setTerm(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'property-tax' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Property Appraisal Value</label>
                <input type="number" value={propertyValue} onChange={e => setPropertyValue(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Tax Rate (%)</label>
                <input type="number" step="0.001" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'estate-tax' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Total Estate Value (Assets)</label>
                <input type="number" value={assets} onChange={e => setAssets(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'capital-gains' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Buy Price</label>
                  <input type="number" value={buyPrice} onChange={e => setBuyPrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Sell Price</label>
                  <input type="number" value={sharePrice} onChange={e => setSharePrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Shares</label>
                  <input type="number" value={shares} onChange={e => setShares(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Tax Rate (%)</label>
                  <input type="number" value={taxRate} onChange={e => setTaxRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'effective-rate' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Nominal Interest Rate (%)</label>
                <input type="number" step="0.01" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Compounding Periods Per Year</label>
                <input type="number" value={frequency} onChange={e => setFrequency(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'mortgage-points' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Loan Amount</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Base Rate (%)</label>
                  <input type="number" step="0.01" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Term (Years)</label>
                  <input type="number" value={term} onChange={e => setTerm(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Points to Buy</label>
                <input type="number" step="0.1" value={points} onChange={e => setPoints(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'heloc' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Estimated Home Value</label>
                <input type="number" value={homeValue} onChange={e => setHomeValue(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Mortgage Balance</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Max LTV (%)</label>
                <input type="number" value={maxLTV} onChange={e => setMaxLTV(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'reverse-mortgage' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Home Value</label>
                <input type="number" value={homeValue} onChange={e => setHomeValue(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Borrower Age</label>
                <input type="number" value={borrowerAge} onChange={e => setBorrowerAge(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'payday-loan' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Loan Amount</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Fee per $100</label>
                  <input type="number" value={loanFee} onChange={e => setLoanFee(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Days to Repay</label>
                  <input type="number" value={days} onChange={e => setDays(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'salary-to-hourly' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Annual Salary</label>
                <input type="number" value={annualSalary} onChange={e => setAnnualSalary(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Hours per Week</label>
                  <input type="number" value={hoursPerWeek} onChange={e => setHoursPerWeek(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Weeks per Year</label>
                  <input type="number" value={weeksPerYear} onChange={e => setWeeksPerYear(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'hourly-to-salary' || mode === 'take-home-pay' || mode === 'freelance-tax' ? (
            <div className="space-y-6">
              {mode === 'hourly-to-salary' ? (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Hourly Rate</label>
                  <input type="number" value={hourlyRate} onChange={e => setHourlyRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Gross Annual Income</label>
                  <input type="number" value={annualSalary} onChange={e => setAnnualSalary(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              )}
              {mode === 'freelance-tax' && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Business Expenses</label>
                  <input type="number" value={businessExpenses} onChange={e => setBusinessExpenses(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              )}
               <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Hours per Week</label>
                  <input type="number" value={hoursPerWeek} onChange={e => setHoursPerWeek(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Weeks per Year</label>
                  <input type="number" value={weeksPerYear} onChange={e => setWeeksPerYear(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'apr' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Loan Amount</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Interest Rate (%)</label>
                  <input type="number" step="0.01" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Term (Years)</label>
                  <input type="number" value={term} onChange={e => setTerm(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Closing Fees & Costs</label>
                <input type="number" value={fees} onChange={e => setFees(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'expense-tracker' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Gross Monthly Income</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Total Monthly Expenses</label>
                <input type="number" value={contributions} onChange={e => setContributions(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'cost-of-living' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Annual Salary</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current City Index</label>
                  <input type="number" value={colIndex1} onChange={e => setColIndex1(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">New City Index</label>
                  <input type="number" value={colIndex2} onChange={e => setColIndex2(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'rent-vs-buy' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Home Purchase Price</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Monthly Rent</label>
                  <input type="number" value={monthlyRent} onChange={e => setMonthlyRent(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Timeframe (Years)</label>
                  <input type="number" value={term} onChange={e => setTerm(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Estimated Appr. (%)</label>
                  <input type="number" value={propertyAppreciation} onChange={e => setPropertyAppreciation(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Maintenance (%)</label>
                  <input type="number" value={maintenance} onChange={e => setMaintenance(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'social-security' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Annual Salary</label>
                <input type="number" value={annualSalary} onChange={e => setAnnualSalary(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Retirement Age</label>
                  <input type="number" value={retirementAge} onChange={e => setRetirementAge(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Age</label>
                  <input type="number" value={currentAge} onChange={e => setCurrentAge(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'inheritance-tax' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Total Inheritance Amount</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'gift-tax' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Gift Amount</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Annual Exemption</label>
                <input type="number" value={giftExemption} onChange={e => setGiftExemption(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </div>
          ) : mode === 'luxury-tax' ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Item Price</label>
                <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Tax Threshold</label>
                  <input type="number" value={luxuryThreshold} onChange={e => setLuxuryThreshold(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Tax Rate (%)</label>
                  <input type="number" value={luxuryRate} onChange={e => setLuxuryRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              </div>
            </div>
          ) : mode === 'dividend-yield' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Stock Price</label>
                <input type="number" value={sharePrice} onChange={e => setSharePrice(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Annual Dividend per Share</label>
                <input type="number" value={dividendPerShare} onChange={e => setDividendPerShare(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
              </div>
            </>
          ) : mode === 'credit-card-payoff' ? (
            <div className="space-y-6">
              <div className="flex bg-slate-100 p-1 rounded-2xl">
                <button
                  onClick={() => setCcPayoffMode('fixed-payment')}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all ${ccPayoffMode === 'fixed-payment' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Fixed Monthly Payment
                </button>
                <button
                  onClick={() => setCcPayoffMode('timeframe')}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all ${ccPayoffMode === 'timeframe' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Payoff Timeframe
                </button>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Card Balance</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-10 py-4 text-lg font-bold outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Interest Rate (%)</label>
                  <input type="number" step="0.01" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
                <div>
                  {ccPayoffMode === 'fixed-payment' ? (
                    <>
                      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Monthly Payment</label>
                      <input type="number" value={monthlyPayment} onChange={e => setMonthlyPaymentInput(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                    </>
                  ) : (
                    <>
                      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Payoff Goal (Months)</label>
                      <input type="number" value={payoffMonths} onChange={e => setPayoffMonths(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">
                  {mode === 'mortgage' ? 'Home Price' : 
                   mode === 'car-loan' || mode === 'lease-vs-buy' ? 'Vehicle Price' : 
                   mode === 'present-value' || mode === 'future-value' ? 'Future/Present Value' :
                   mode === 'annuity-payout' ? 'Initial Sum' : 
                   mode === 'inflation' ? 'Current Amount' : 
                   mode === 'student-loan-refinance' || mode === 'debt-consolidation' ? 'Total Debt Amount' : 'Principal Amount'}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input type="number" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-10 py-4 text-lg font-bold focus:border-slate-900 focus:bg-white outline-none transition-all" />
                </div>
              </div>

              {mode === 'savings-goal' && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Target Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                    <input type="number" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-10 py-4 text-lg font-bold focus:border-slate-900 focus:bg-white outline-none transition-all" />
                  </div>
                </div>
              )}

              {mode === 'lease-vs-buy' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Monthly Lease</label>
                    <input type="number" value={monthlyLease} onChange={e => setMonthlyLease(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Residual Value</label>
                    <input type="number" value={residualValue} onChange={e => setResidualValue(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                  </div>
                </div>
              )}

              {(mode === 'retirement' || mode === '401k' || mode === 'annuity-payout') && (
                <div className="grid grid-cols-2 gap-4">
                  {mode !== 'annuity-payout' && (
                    <>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Age</label>
                        <input type="number" value={currentAge} onChange={e => setCurrentAge(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Retire Age</label>
                        <input type="number" value={retirementAge} onChange={e => setRetirementAge(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                      </div>
                    </>
                  )}
                  {mode === 'retirement' && (
                    <div className="col-span-2">
                       <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Withdrawal Rate (%)</label>
                       <input type="number" value={withdrawalRate} onChange={e => setWithdrawalRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                    </div>
                  )}
                  {mode === '401k' && (
                    <div className="col-span-2">
                       <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Employer Match (%)</label>
                       <input type="number" value={employerMatch} onChange={e => setEmployerMatch(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                    </div>
                  )}
                </div>
              )}

              {(mode === 'mortgage' || mode === 'loan' || mode === 'car-loan' || mode === 'lease-vs-buy') && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Down Payment</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                    <input type="number" value={downPayment} onChange={e => setDownPayment(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-10 py-4 text-lg font-bold focus:border-slate-900 focus:bg-white outline-none transition-all" />
                  </div>
                </div>
              )}

              {mode === 'car-loan' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Trade-in Value</label>
                    <input type="number" value={tradeIn} onChange={e => setTradeIn(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Sales Tax (%)</label>
                    <input type="number" value={salesTax} onChange={e => setSalesTax(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                  </div>
                </div>
              )}

              {(mode === 'student-loan-refinance' || mode === 'debt-consolidation') && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Monthly Payment</label>
                    <input type="number" value={currentMonthlyPayment} onChange={e => setCurrentMonthlyPayment(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Current Interest Rate (%)</label>
                    <input type="number" step="0.01" value={currentInterestRate} onChange={e => setCurrentInterestRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                  </div>
                </div>
              )}

              {mode === 'inflation' && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Expected Inflation Rate (%)</label>
                  <input type="number" value={inflationRate} onChange={e => setInflationRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                </div>
              )}

              {mode !== 'credit-card-payoff' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      {mode === 'student-loan-refinance' || mode === 'debt-consolidation' ? 'New Interest Rate (%)' : 'Interest Rate (%)'}
                    </label>
                    <input type="number" step="0.01" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      {mode === 'student-loan-refinance' || mode === 'debt-consolidation' ? 'New Term (Years)' : `Term (${mode === 'car-loan' ? 'Months' : 'Years'})`}
                    </label>
                    <input type="number" value={term} onChange={e => setTerm(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none" />
                  </div>
                </div>
              )}

              {(mode === 'compound-interest' || mode === 'investment') && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Compounding Frequency</label>
                  <select value={frequency} onChange={e => setFrequency(e.target.value)} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-4 font-bold outline-none appearance-none">
                    <option value="1">Annually</option>
                    <option value="2">Semi-annually</option>
                    <option value="4">Quarterly</option>
                    <option value="12">Monthly</option>
                    <option value="365">Daily</option>
                  </select>
                </div>
              )}
            </>
          )}
        </div>

        <div className="space-y-6">
          {results ? (
            <>
              <div className="p-8 bg-slate-900 rounded-3xl text-white shadow-xl">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
                  {mode === 'roi' ? 'Return on Investment' : 
                   mode === 'simple-interest' ? 'Total Interest' :
                   mode === 'savings-goal' ? 'Required Monthly Deposit' :
                   mode === 'retirement' ? 'Projected Nest Egg' :
                   mode === '401k' ? 'Final 401k Balance' :
                   mode === 'present-value' ? 'Present Value' :
                   mode === 'future-value' ? 'Future Value' :
                   mode === 'annuity-payout' ? 'Monthly Payout' :
                   mode === 'lease-vs-buy' ? `Recommendation: Use ${results.recommendation}` :
                   mode === 'credit-card-payoff' ? (ccPayoffMode === 'fixed-payment' ? 'Estimated Payoff Time' : 'Required Monthly Payment') :
                   mode === 'net-worth' ? 'Your Total Net Worth' :
                   mode === 'inflation' ? 'Adjusted Future Value' :
                   mode === 'currency-converter' ? 'Converted Amount' :
                   mode === 'stock-profit' ? 'Total Stock Profit' :
                   mode === 'crypto-profit' ? 'Total Crypto Profit' :
                   mode === 'dividend-yield' ? 'Annual Dividend Yield' :
                   mode === 'black-scholes-option' ? 'Call Option Price' :
                   mode === 'budget-planner' ? 'Budget Remaining' :
                   mode === 'emergency-fund' ? 'Recommended Emergency Fund' :
                   mode === 'apr' ? 'Annual Percentage Rate (APR)' :
                   mode === 'effective-rate' ? 'Effective Annual Rate' :
                   mode === 'capital-gains' ? 'Net Capital Profit' :
                   mode === 'estate-tax' ? 'Estimated Estate Tax' :
                   mode === 'property-tax' ? 'Annual Property Tax' :
                   mode === 'wealth-projection' ? 'Estimated Future Wealth' :
                   mode === 'portfolio-diversification' ? 'Diversification Score' :
                   mode === 'risk-tolerance' ? 'Risk Profile' :
                   mode === 'mortgage-points' ? 'Break-Even Point (Months)' :
                   mode === 'heloc' ? 'Available HELOC Credit' :
                   mode === 'reverse-mortgage' ? 'Estimated Lump Sum' :
                   mode === 'payday-loan' ? 'APR (Annual Percentage Rate)' :
                   mode === 'salary-to-hourly' ? 'Hourly Rate Equivalent' :
                   mode === 'hourly-to-salary' ? 'Annual Salary Equivalent' :
                   mode === 'take-home-pay' ? 'Estimated Annual Take-Home' :
                   mode === 'freelance-tax' ? 'Estimated Total Tax Due' :
                   mode === 'cd-ladder' ? 'Annual Interest Earned' :
                   mode === 'expense-tracker' ? 'Total Monthly Savings' :
                   mode === 'cost-of-living' ? 'New Required Salary' :
                   mode === 'rent-vs-buy' ? 'Years to Break Even' :
                   mode === 'social-security' ? 'Est. Monthly Benefit' :
                   mode === 'inheritance-tax' ? 'Estimated Tax Due' :
                   mode === 'gift-tax' ? 'Tax on Gift' :
                   mode === 'luxury-tax' ? 'Luxury Tax Amount' :
                   mode === 'mortgage' || mode === 'loan' || mode === 'car-loan' || mode === 'debt-consolidation' || mode === 'student-loan-refinance' || mode === 'home-equity-loan' || mode === 'title-loan' || mode === 'personal-loan' || mode === 'small-business-loan' ? 'Monthly Payment' : 'Final Balance'}
                </h3>
                <div className="text-5xl font-black text-emerald-400 font-mono tracking-tighter">
                  {results.error ? (
                    <div className="text-lg text-red-400 font-bold whitespace-normal leading-tight">
                      {results.error}
                    </div>
                  ) : mode === 'roi' ? `${results.roi.toFixed(2)}%` : 
                   mode === 'dividend-yield' ? `${results.yield.toFixed(2)}%` :
                   mode === 'credit-card-payoff' ? (ccPayoffMode === 'fixed-payment' ? `${results.monthsToPayoff} Months` : formatCurrency(results.monthlyPayment)) :
                   mode === 'apr' ? `${results.apr.toFixed(3)}%` :
                   mode === 'effective-rate' ? `${results.effectiveRate.toFixed(3)}%` :
                   mode === 'risk-tolerance' ? results.profile :
                   mode === 'portfolio-diversification' ? `${results.score.toFixed(0)}/100` :
                   mode === 'mortgage-points' ? `${results.breakEvenMonths.toFixed(1)} Months` :
                   mode === 'payday-loan' ? `${results.apr.toFixed(1)}%` :
                   mode === 'freelance-tax' ? formatCurrency(results.estimatedTaxDue) :
                   mode === 'take-home-pay' ? formatCurrency(results.takeHomeAnnual) :
                   mode === 'salary-to-hourly' ? formatCurrency(results.hourlyRate) :
                   mode === 'hourly-to-salary' ? formatCurrency(results.annualSalary) :
                   mode === 'heloc' ? formatCurrency(results.availableCredit) :
                   mode === 'reverse-mortgage' ? formatCurrency(results.estimatedLumpSum) :
                   mode === 'expense-tracker' ? formatCurrency(results.savings) :
                   mode === 'cost-of-living' ? formatCurrency(results.requiredInCity2) :
                   mode === 'rent-vs-buy' ? formatCurrency(results.buyProfit) :
                   mode === 'social-security' ? formatCurrency(results.monthlyBenefit) :
                   mode === 'inheritance-tax' || mode === 'gift-tax' || mode === 'luxury-tax' ? formatCurrency(results.taxDue) :
                   mode === 'savings-goal' ? formatCurrency(results.monthlyContribution) :
                   mode === 'retirement' ? formatCurrency(results.nestEgg) :
                   mode === 'annuity-payout' ? formatCurrency(results.monthlyPayout) :
                   mode === 'present-value' ? formatCurrency(results.presentValue) :
                   mode === 'future-value' ? formatCurrency(results.futureValue) :
                   mode === 'net-worth' ? formatCurrency(results.netWorth) :
                   mode === 'inflation' ? formatCurrency(results.adjustedValue) :
                   mode === 'black-scholes-option' ? `Call: ${formatCurrency(results.callPrice)} / Put: ${formatCurrency(results.putPrice)}` :
                   mode === 'budget-planner' ? formatCurrency(results.remaining) :
                   mode === 'emergency-fund' ? formatCurrency(results.targetFund) :
                   mode === 'wealth-projection' ? formatCurrency(results.futureWealth) :
                   mode === 'property-tax' ? formatCurrency(results.annualTax) :
                   mode === 'estate-tax' ? formatCurrency(results.estimatedTax) :
                   mode === 'capital-gains' ? formatCurrency(results.netProfit) :
                   mode === 'currency-converter' ? results.convertedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) :
                   mode === 'stock-profit' || mode === 'crypto-profit' ? formatCurrency(results.totalProfit) :
                   mode === 'simple-interest' ? formatCurrency(results.interest) :
                   mode === 'lease-vs-buy' ? formatCurrency(mode === 'lease-vs-buy' ? (results.recommendation === 'Buying' ? results.totalBuyCost : results.totalLeaseCost) : 0) :
                   mode === 'mortgage' || mode === 'loan' || mode === 'car-loan' || mode === 'debt-consolidation' || mode === 'student-loan-refinance' || mode === 'home-equity-loan' || mode === 'title-loan' || mode === 'personal-loan' || mode === 'small-business-loan' ? formatCurrency(results.monthlyPayment || results.newMonthlyPayment) : formatCurrency(results.finalBalance)}
                </div>
                
                <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-2 gap-8">
                  {results.error ? (
                    <div className="col-span-2 text-slate-400 text-xs italic">
                      Please correct the errors above to see detailed breakdown.
                    </div>
                  ) : (mode === 'student-loan-refinance' || mode === 'debt-consolidation') ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Saving</div>
                        <div className="text-xl font-bold text-emerald-400">{formatCurrency(results.monthlySavings)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Lifetime Saving</div>
                        <div className="text-xl font-bold text-emerald-400">{formatCurrency(results.totalSavings)}</div>
                      </div>
                    </>
                  ) : mode === 'apr' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Base Monthly</div>
                        <div className="text-xl font-bold">{formatCurrency(results.monthlyPayment)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Fees</div>
                        <div className="text-xl font-bold">{formatCurrency(parseFloat(fees))}</div>
                      </div>
                    </>
                  ) : mode === 'capital-gains' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Gross Gain</div>
                        <div className="text-xl font-bold">{formatCurrency(results.grossProfit)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Tax owed</div>
                        <div className="text-xl font-bold">{formatCurrency(results.taxAmount)}</div>
                      </div>
                    </>
                  ) : mode === 'property-tax' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Tax</div>
                        <div className="text-xl font-bold">{formatCurrency(results.monthlyTax)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Appraisal</div>
                        <div className="text-xl font-bold">{formatCurrency(parseFloat(propertyValue))}</div>
                      </div>
                    </>
                  ) : mode === 'credit-card-payoff' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Interest</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalInterest)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Paid</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalPaid)}</div>
                      </div>
                      <div className="col-span-2 border-t border-white/5 pt-4">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Estimated Payoff Date</div>
                        <div className="text-2xl font-bold text-emerald-400">{results.payoffDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric', day: 'numeric' })}</div>
                      </div>
                    </>
                  ) : mode === 'wealth-projection' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Contributions</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalContributions)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Gain</div>
                        <div className="text-xl font-bold">{formatCurrency(results.futureWealth - results.totalContributions - parseFloat(principal))}</div>
                      </div>
                    </>
                  ) : mode === 'mortgage-points' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Cost of Points</div>
                        <div className="text-xl font-bold">{formatCurrency(results.pointCost)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Saving</div>
                        <div className="text-xl font-bold">{formatCurrency(results.monthlySavings)}</div>
                      </div>
                    </>
                  ) : mode === 'heloc' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Equity</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalEquity)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">LTV Ratio</div>
                        <div className="text-xl font-bold">{results.ltvRatio.toFixed(1)}%</div>
                      </div>
                    </>
                  ) : mode === 'payday-loan' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Fee</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalCost)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Repayment</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalRepayment)}</div>
                      </div>
                    </>
                  ) : mode === 'take-home-pay' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Net</div>
                        <div className="text-xl font-bold">{formatCurrency(results.takeHomeMonthly)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Tax</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalTax)}</div>
                      </div>
                    </>
                  ) : mode === 'freelance-tax' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Net After Tax</div>
                        <div className="text-xl font-bold">{formatCurrency(results.netAfterTax)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Tax Percentage</div>
                        <div className="text-xl font-bold">{results.taxPercentage.toFixed(1)}%</div>
                      </div>
                    </>
                  ) : mode === 'cd-ladder' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Amt Per Rung</div>
                        <div className="text-xl font-bold">{formatCurrency(results.amountPerRung)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Int (Est)</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalInterestOverCycle)}</div>
                      </div>
                    </>
                  ) : mode === 'expense-tracker' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Savings Rate</div>
                        <div className="text-xl font-bold">{results.savingsRate.toFixed(1)}%</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Saving</div>
                        <div className="text-xl font-bold">{formatCurrency(results.monthlySavings)}</div>
                      </div>
                    </>
                  ) : mode === 'cost-of-living' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Difference</div>
                        <div className="text-xl font-bold">{formatCurrency(results.difference)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Percentage Change</div>
                        <div className="text-xl font-bold">{results.percentage.toFixed(1)}%</div>
                      </div>
                    </>
                  ) : mode === 'rent-vs-buy' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Rent Cost</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalRent)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Future Home Value</div>
                        <div className="text-xl font-bold">{formatCurrency(results.futureValue)}</div>
                      </div>
                    </>
                  ) : mode === 'social-security' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Annual Benefit</div>
                        <div className="text-xl font-bold">{formatCurrency(results.annualBenefit)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Retirement Age</div>
                        <div className="text-xl font-bold">{retirementAge}</div>
                      </div>
                    </>
                  ) : mode === 'inheritance-tax' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Net Inheritance</div>
                        <div className="text-xl font-bold">{formatCurrency(results.netInheritance)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Effective Rate</div>
                        <div className="text-xl font-bold">{results.effectiveRate.toFixed(1)}%</div>
                      </div>
                    </>
                  ) : mode === 'gift-tax' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Taxable Amount</div>
                        <div className="text-xl font-bold">{formatCurrency(results.taxableAmount)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Net Gift</div>
                        <div className="text-xl font-bold">{formatCurrency(results.netGift)}</div>
                      </div>
                    </>
                  ) : mode === 'luxury-tax' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Taxable Amount</div>
                        <div className="text-xl font-bold">{formatCurrency(results.taxableAmount)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Price</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalPrice)}</div>
                      </div>
                    </>
                  ) : mode === 'black-scholes-option' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Greek: Delta</div>
                        <div className="text-xl font-bold">{results.deltaCall.toFixed(4)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Greek: Gamma</div>
                        <div className="text-xl font-bold">{results.gamma.toFixed(4)}</div>
                      </div>
                    </>
                  ) : mode === 'budget-planner' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Expenses</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalExpenses)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Expense Ratio</div>
                        <div className="text-xl font-bold">{results.expenseRatio.toFixed(1)}%</div>
                      </div>
                    </>
                  ) : mode === 'emergency-fund' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Cost</div>
                        <div className="text-xl font-bold">{formatCurrency(results.currentMonthlyExpenses)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Months Goal</div>
                        <div className="text-xl font-bold">{emergencyMonths}</div>
                      </div>
                    </>
                  ) : mode === 'crypto-profit' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">ROI</div>
                        <div className="text-xl font-bold">{results.roi.toFixed(2)}%</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Break-Even Price</div>
                        <div className="text-xl font-bold">{formatCurrency(results.breakEven)}</div>
                      </div>
                    </>
                  ) : mode === 'inflation' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Value Loss</div>
                        <div className="text-xl font-bold">{formatCurrency(results.lossOfValue)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Purchasing Power</div>
                        <div className="text-xl font-bold">{formatCurrency(results.purchasingPower)}</div>
                      </div>
                    </>
                  ) : mode === 'credit-card-payoff' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Interest</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalInterest)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Paid</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalPaid)}</div>
                      </div>
                      <div className="col-span-2">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Estimated Payoff Date</div>
                        <div className="text-xl font-bold text-emerald-400">
                          {results.payoffDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                        </div>
                      </div>
                    </>
                  ) : mode === 'retirement' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Income</div>
                        <div className="text-xl font-bold">{formatCurrency(results.monthlyIncome)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Years to Retire</div>
                        <div className="text-xl font-bold">{results.yearsToRetirement}</div>
                      </div>
                    </>
                  ) : mode === 'roi' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Net Profit</div>
                        <div className="text-xl font-bold">{formatCurrency(results.profit)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Inv. Ratio</div>
                        <div className="text-xl font-bold">{results.ratio.toFixed(2)}x</div>
                      </div>
                    </>
                  ) : mode === 'simple-interest' ? (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Value</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalValue)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Principal</div>
                        <div className="text-xl font-bold">{formatCurrency(parseFloat(principal))}</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Interest</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalInterest)}</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Paid/Invested</div>
                        <div className="text-xl font-bold">{formatCurrency(results.totalPayment || results.totalInvested)}</div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {((mode === 'mortgage' || mode === 'loan') && results.schedule) && (
                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h4 className="font-bold text-slate-800">Amortization Preview</h4>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 sticky top-0 text-slate-500 font-bold uppercase tracking-wider">
                        <tr>
                          <th className="px-6 py-3">Period</th>
                          <th className="px-6 py-3 text-right">Balance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 font-mono">
                        {results.schedule.map((row: any, i: number) => (
                          <tr key={i} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-3 font-sans font-bold">{row.period}</td>
                            <td className="px-6 py-3 text-right text-slate-600">{formatCurrency(row.balance)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="p-12 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
              <Calculator size={48} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Enter details to see results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
