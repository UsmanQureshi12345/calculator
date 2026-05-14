import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CALCULATOR_CONTENT } from '../data/calculatorContent';
import { CATEGORIES, TOOL_NAMES } from '../data/categories';
import { Icon } from '../components/ui/Icon';
import { ChevronRight, HelpCircle, BookOpen, Calculator as CalcIcon, Lightbulb, CheckCircle2 } from 'lucide-react';
import BMICalculator from '../components/calculators/BMICalculator';
import FinanceCalculators from '../components/calculators/FinanceCalculators';
import StandardCalculator from '../components/ui/StandardCalculator';
import AddingMachine from '../components/calculators/math/AddingMachine';
import LongAdditionCalculator from '../components/calculators/math/LongAdditionCalculator';
import ModuloCalculator from '../components/calculators/math/ModuloCalculator';
import SignificantFiguresCalculator from '../components/calculators/math/SignificantFiguresCalculator';
import NumbersToWordsConverter from '../components/calculators/math/NumbersToWordsConverter';
import RoundingCalculator from '../components/calculators/math/RoundingCalculator';
import LongSubtractionCalculator from '../components/calculators/math/LongSubtractionCalculator';
import ScientificNotationCalculator from '../components/calculators/math/ScientificNotationCalculator';
import AbsoluteValueCalculator from '../components/calculators/math/AbsoluteValueCalculator';
import LongMultiplicationCalculator from '../components/calculators/math/LongMultiplicationCalculator';
import LongDivisionCalculator from '../components/calculators/math/LongDivisionCalculator';
import PlaceValueCalculator from '../components/calculators/math/PlaceValueCalculator';
import SumCalculator from '../components/calculators/math/SumCalculator';
import LatticeMultiplicationCalculator from '../components/calculators/math/LatticeMultiplicationCalculator';
import MathEquationSolver from '../components/calculators/math/MathEquationSolver';
import FractionsCalculator from '../components/calculators/math/FractionsCalculator';
import SimplifyFractionsCalculator from '../components/calculators/math/SimplifyFractionsCalculator';
import ComparingFractionsCalculator from '../components/calculators/math/ComparingFractionsCalculator';
import EquivalentFractionsFinder from '../components/calculators/math/EquivalentFractionsFinder';
import GCFLCMCalculator from '../components/calculators/math/GCFLCMCalculator';
import RatioConverter from '../components/calculators/math/RatioConverter';
import DecimalFractionConverter from '../components/calculators/math/DecimalFractionConverter';
import PercentageFractionConverter from '../components/calculators/math/PercentageFractionConverter';
import RoundingFractionsCalculator from '../components/calculators/math/RoundingFractionsCalculator';
import AdvancedFractionOperations from '../components/calculators/math/AdvancedFractionOperations';
import FractionLongDivisionCalculator from '../components/calculators/math/FractionLongDivisionCalculator';
import MixedNumbersCalculator from '../components/calculators/math/MixedNumbersCalculator';
import ComplexFractionsCalculator from '../components/calculators/math/ComplexFractionsCalculator';
import StandardNotationCalculator from '../components/calculators/math/StandardNotationCalculator';
import CheckWritingCalculator from '../components/calculators/math/CheckWritingCalculator';
import RoundingMethodsCalculator from '../components/calculators/math/RoundingMethodsCalculator';
import RoundToNearestMultipleCalculator from '../components/calculators/math/RoundToNearestMultipleCalculator';
import AbsoluteDifferenceCalculator from '../components/calculators/math/AbsoluteDifferenceCalculator';
import PercentageCalculators from '../components/calculators/math/PercentageCalculators';
import TipCalculator from '../components/calculators/math/TipCalculator';
import DiscountCalculator from '../components/calculators/math/DiscountCalculator';

import StatisticsCalculators from '../components/calculators/math/StatisticsCalculators';
import ProbabilityCalculators from '../components/calculators/math/ProbabilityCalculators';
import DistributionCalculators from '../components/calculators/math/DistributionCalculators';
import CorrelationCalculator from '../components/calculators/math/CorrelationCalculator';
import InferentialStatsCalculators from '../components/calculators/math/InferentialStatsCalculators';
import GeometryCalculators from '../components/calculators/math/GeometryCalculators';
import TrigonometryCalculators from '../components/calculators/math/TrigonometryCalculators';
import CoordinateCalculators from '../components/calculators/math/CoordinateCalculators';
import TriangleRelationshipCalculators from '../components/calculators/math/TriangleRelationshipCalculators';
import PhysicsCalculators from '../components/calculators/math/PhysicsCalculators';
import ElectricityCalculators from '../components/calculators/math/ElectricityCalculators';

import AdvancedEquationSolvers from '../components/calculators/math/AdvancedEquationSolvers';
import MatrixCalculators from '../components/calculators/math/MatrixCalculators';
import HigherDegreeSolver from '../components/calculators/math/HigherDegreeSolver';
import SequenceCalculators from '../components/calculators/math/SequenceCalculators';
import AdvancedMathFunctions from '../components/calculators/math/AdvancedMathFunctions';
import PolynomialFactorizer from '../components/calculators/math/PolynomialFactorizer';

import QuadraticFormulaSolver from '../components/calculators/math/QuadraticFormulaSolver';
import SimultaneousEquationsCalculator from '../components/calculators/math/SimultaneousEquationsCalculator';
import LogarithmCalculator from '../components/calculators/math/LogarithmCalculator';

export default function CalculatorPage() {
  const { slug } = useParams();
  
  // Find category based on slug (this is a bit simplified, usually you'd have a tools map)
  const category = CATEGORIES.find(c => slug?.includes(c.id)) || CATEGORIES[0];
  const content = CALCULATOR_CONTENT[slug || ''] || CALCULATOR_CONTENT['bmi-calculator'];
  
  const getToolDisplayName = () => {
    if (!slug) return 'Calculator';
    for (const cat in TOOL_NAMES) {
      const found = TOOL_NAMES[cat].find(name => name.toLowerCase().replace(/ /g, '-') === slug);
      if (found) return found;
    }
    // Fallback to slug title case
    return slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const name = getToolDisplayName();

  const renderCalculator = () => {
    switch (slug) {
      case 'bmi-calculator': return <BMICalculator />;
      case 'mortgage-calculator': return <FinanceCalculators initialMode="mortgage" />;
      case 'loan-calculator': return <FinanceCalculators initialMode="loan" />;
      case 'car-loan-payment-calculator': return <FinanceCalculators initialMode="car-loan" />;
      case 'amortization-schedule-calculator': return <FinanceCalculators initialMode="mortgage" />;
      case 'investment-calculator': return <FinanceCalculators initialMode="investment" />;
      case 'simple-interest-calculator': return <FinanceCalculators initialMode="simple-interest" />;
      case 'compound-interest-calculator': return <FinanceCalculators initialMode="compound-interest" />;
      case 'roi-calculator': return <FinanceCalculators initialMode="roi" />;
      case 'savings-goal-calculator': return <FinanceCalculators initialMode="savings-goal" />;
      case 'retirement-calculator': return <FinanceCalculators initialMode="retirement" />;
      case '401k-calculator': return <FinanceCalculators initialMode="401k" />;
      case 'present-value-calculator': return <FinanceCalculators initialMode="present-value" />;
      case 'future-value-calculator': return <FinanceCalculators initialMode="future-value" />;
      case 'annuity-payout-calculator': return <FinanceCalculators initialMode="annuity-payout" />;
      case 'lease-vs-buy-calculator': return <FinanceCalculators initialMode="lease-vs-buy" />;
      case 'cd-ladder-calculator': return <FinanceCalculators initialMode="cd-ladder" />;
      case 'credit-card-payoff':
      case 'credit-card-payoff-calculator': return <FinanceCalculators initialMode="credit-card-payoff" />;
      case 'student-loan-refinance':
      case 'student-loan-refinance-calculator': return <FinanceCalculators initialMode="student-loan-refinance" />;
      case 'debt-consolidation':
      case 'debt-consolidation-calculator': return <FinanceCalculators initialMode="debt-consolidation" />;
      case 'net-worth-calculator': return <FinanceCalculators initialMode="net-worth" />;
      case 'inflation-calculator': return <FinanceCalculators initialMode="inflation" />;
      case 'currency-converter': return <FinanceCalculators initialMode="currency-converter" />;
      case 'stock-profit-calculator': return <FinanceCalculators initialMode="stock-profit" />;
      case 'dividend-yield-calculator': return <FinanceCalculators initialMode="dividend-yield" />;
      case 'black-scholes-option-pricing':
      case 'black-scholes-option-calculator': return <FinanceCalculators initialMode="black-scholes-option" />;
      case 'cryptocurrency-profit-calc':
      case 'cryptocurrency-profit-calculator': return <FinanceCalculators initialMode="crypto-profit" />;
      case 'budget-planner':
      case 'budget-planner-calculator': return <FinanceCalculators initialMode="budget-planner" />;
      case 'emergency-fund-calculator': return <FinanceCalculators initialMode="emergency-fund" />;
      case 'home-equity-loan-calc':
      case 'home-equity-loan-calculator': return <FinanceCalculators initialMode="home-equity-loan" />;
      case 'title-loan-calculator': return <FinanceCalculators initialMode="title-loan" />;
      case 'personal-loan-calculator': return <FinanceCalculators initialMode="personal-loan" />;
      case 'small-business-loan-calc':
      case 'small-business-loan-calculator': return <FinanceCalculators initialMode="small-business-loan" />;
      case 'apr-calculator': return <FinanceCalculators initialMode="apr" />;
      case 'effective-interest-rate':
      case 'effective-interest-rate-calculator': return <FinanceCalculators initialMode="effective-rate" />;
      case 'capital-gains-tax-calc':
      case 'capital-gains-tax-calculator': return <FinanceCalculators initialMode="capital-gains" />;
      case 'estate-tax-calculator': return <FinanceCalculators initialMode="estate-tax" />;
      case 'property-tax-calculator': return <FinanceCalculators initialMode="property-tax" />;
      case 'wealth-growth-projection':
      case 'wealth-growth-projection-calculator': return <FinanceCalculators initialMode="wealth-projection" />;
      case 'portfolio-diversification-score':
      case 'portfolio-diversification-calculator': return <FinanceCalculators initialMode="portfolio-diversification" />;
      case 'risk-tolerance-quiz': return <FinanceCalculators initialMode="risk-tolerance" />;
      case 'mortgage-points-calculator': return <FinanceCalculators initialMode="mortgage-points" />;
      case 'heloc-calculator': return <FinanceCalculators initialMode="heloc" />;
      case 'reverse-mortgage-calculator': return <FinanceCalculators initialMode="reverse-mortgage" />;
      case 'payday-loan-calculator': return <FinanceCalculators initialMode="payday-loan" />;
      case 'salary-to-hourly-wage': return <FinanceCalculators initialMode="salary-to-hourly" />;
      case 'hourly-to-annual-salary': return <FinanceCalculators initialMode="hourly-to-salary" />;
      case 'take-home-pay-calculator': return <FinanceCalculators initialMode="take-home-pay" />;
      case 'freelance-tax-estimator': return <FinanceCalculators initialMode="freelance-tax" />;
      case 'expense-tracker': return <FinanceCalculators initialMode="expense-tracker" />;
      case 'cost-of-living-comparison':
      case 'cost-of-living-calculator': return <FinanceCalculators initialMode="cost-of-living" />;
      case 'rent-vs-buy-calculator': return <FinanceCalculators initialMode="rent-vs-buy" />;
      case 'social-security-estimator':
      case 'social-security-calculator': return <FinanceCalculators initialMode="social-security" />;
      case 'inheritance-tax-calc':
      case 'inheritance-tax-calculator': return <FinanceCalculators initialMode="inheritance-tax" />;
      case 'gift-tax-calculator': return <FinanceCalculators initialMode="gift-tax" />;
      case 'luxury-tax-calculator': return <FinanceCalculators initialMode="luxury-tax" />;
      case 'long-addition-calculator': return <LongAdditionCalculator />;
      case 'long-subtraction-calculator': return <LongSubtractionCalculator />;
      case 'long-multiplication-calculator': return <LongMultiplicationCalculator />;
      case 'long-division-calculator-with-decimals': return <LongDivisionCalculator initialMode="decimal" />;
      case 'long-division-calculator-with-remainders': return <LongDivisionCalculator initialMode="remainder" />;
      case 'modulo-calculator': return <ModuloCalculator />;
      case 'significant-figures-calculator': return <SignificantFiguresCalculator />;
      case 'significant-figures-counter': return <SignificantFiguresCalculator />;
      case 'significant-figures-rounding': return <SignificantFiguresCalculator />;
      case 'numbers-to-words-converter': return <NumbersToWordsConverter />;
      case 'digits-to-words': return <NumbersToWordsConverter />;
      case 'check-writing-calculator': return <CheckWritingCalculator />;
      case 'rounding-numbers-calculator': return <RoundingCalculator />;
      case 'rounding-methods-calculator': return <RoundingMethodsCalculator />;
      case 'round-to-nearest-multiple': return <RoundToNearestMultipleCalculator />;
      case 'scientific-notation-calculator': return <ScientificNotationCalculator />;
      case 'scientific-notation-converter': return <ScientificNotationCalculator />;
      case 'absolute-value-calculator': return <AbsoluteValueCalculator />;
      case 'absolute-difference-calculator': return <AbsoluteDifferenceCalculator />;
      case 'expanded-form-calculator': return <PlaceValueCalculator />;
      case 'standard-form-calculator': return <ScientificNotationCalculator />;
      case 'place-value-calculator': return <PlaceValueCalculator />;
      case 'sum-calculator': return <SumCalculator />;
      case 'lattice-multiplication-calculator': return <LatticeMultiplicationCalculator />;
      case 'math-equation-solver': return <MathEquationSolver />;
      case 'linear-equation-solver': return <MathEquationSolver />;
      case 'quadratic-formula-solver': return <QuadraticFormulaSolver />;
      case 'polynomial-factorization':
      case 'polynomial-factorization-calculator': return <PolynomialFactorizer />;
      case 'cubic-equation-solver': return <HigherDegreeSolver initialMode="cubic" />;
      case 'completing-the-square':
      case 'complete-the-square-calculator':
      case 'completing-the-square-calculator': return <HigherDegreeSolver initialMode="complete-square" />;
      case 'synthetic-division-calculator': return <HigherDegreeSolver initialMode="synthetic-div" />;
      case 'simultaneous-equations-calculator': return <SimultaneousEquationsCalculator />;
      case 'matrix-multiplication-calculator': return <MatrixCalculators initialMode="multiply" />;
      case 'matrix-determinant-calculator': return <MatrixCalculators initialMode="determinant" />;
      case 'inverse-matrix-calculator': return <MatrixCalculators initialMode="inverse" />;
      case 'inequality-solver': return <AdvancedEquationSolvers initialMode="inequality" />;
      case 'absolute-value-equation-solver': return <AdvancedEquationSolvers initialMode="abs-value" />;
      case 'arithmetic-series-calculator':
      case 'arithmetic-progression':
      case 'arithmetic-progression-calculator': return <SequenceCalculators initialMode="arithmetic" />;
      case 'geometric-series-calculator':
      case 'geometric-progression':
      case 'geometric-progression-calculator': return <SequenceCalculators initialMode="geometric" />;
      case 'sequence-and-series-calculator': return <SequenceCalculators />;
      case 'power-and-exponent-calculator': return <AdvancedMathFunctions initialMode="power" />;
      case 'radical-simplifier-calculator': 
      case 'radical-simplified': return <AdvancedMathFunctions initialMode="radical" />;
      case 'binomial-expansion-calculator': return <AdvancedMathFunctions initialMode="binomial" />;
      case 'logarithmic-change-of-base-calculator':
      case 'logarithmic-change-of-base': return <AdvancedMathFunctions initialMode="log-base" />;
      case 'logarithm-calculator': return <LogarithmCalculator />;
      case 'fractions-calculator': return <FractionsCalculator />;
      case 'adding-fractions-calculator': return <FractionsCalculator />;
      case 'subtracting-fractions-calculator': return <FractionsCalculator />;
      case 'multiplying-fractions-calculator': return <FractionsCalculator />;
      case 'dividing-fractions-calculator': return <FractionsCalculator />;
      case 'equivalent-fractions-finder': return <EquivalentFractionsFinder />;
      case 'greatest-common-factor-gcf': return <GCFLCMCalculator />;
      case 'least-common-multiple-lcm': return <GCFLCMCalculator />;
      case 'ratio-to-fraction-converter': return <RatioConverter />;
      case 'fraction-to-ratio-calculator': return <RatioConverter />;
      case 'fraction-to-decimal-calculator': return <DecimalFractionConverter />;
      case 'decimal-to-fraction-calculator': return <DecimalFractionConverter />;
      case 'percentage-to-fraction':
      case 'percentage-to-fraction-calculator': return <PercentageFractionConverter initialMode="p-to-f" />;
      case 'fraction-to-percentage':
      case 'fraction-to-percentage-calculator': return <PercentageFractionConverter initialMode="f-to-p" />;
      case 'rounding-fractions':
      case 'rounding-fractions-calculator': return <RoundingFractionsCalculator />;
      case 'big-fraction-simplifier': return <AdvancedFractionOperations initialMode="big-simplify" />;
      case 'negative-fraction-calculator': return <AdvancedFractionOperations initialMode="negative" />;
      case 'fraction-square-root':
      case 'fraction-square-root-calculator': return <AdvancedFractionOperations initialMode="square-root" />;
      case 'reciprocal-calculator': return <AdvancedFractionOperations initialMode="reciprocal" />;
      case 'fraction-long-division':
      case 'fraction-long-division-calculator': return <FractionLongDivisionCalculator />;
      case 'simplify-fractions-calculator': return <SimplifyFractionsCalculator />;
      case 'simplifying-fractions-calculator': return <SimplifyFractionsCalculator />;
      case 'comparing-fractions-calculator': return <ComparingFractionsCalculator />;
      case 'mixed-number-to-improper-fraction': return <MixedNumbersCalculator />;
      case 'improper-fraction-to-mixed-number': return <MixedNumbersCalculator />;
      case 'complex-fraction-solver': return <ComplexFractionsCalculator />;
      case 'complex-fraction-calculator': return <ComplexFractionsCalculator />;
      case 'simplifying-complex-fractions-calculator': return <ComplexFractionsCalculator />;
      case 'number-and-word-to-standard-notation-calculator': return <StandardNotationCalculator />;
      case 'standard-notation-calculator': return <StandardNotationCalculator />;
      case 'math-calculator': return <div className="max-w-md mx-auto"><StandardCalculator /></div>;
      case 'basic-calculator': return <div className="max-w-md mx-auto"><StandardCalculator /></div>;
      case 'adding-machine-calculator': return <div className="max-w-md mx-auto"><AddingMachine /></div>;
      case 'percentage-calculator': return <PercentageCalculators initialMode="basic" />;
      case 'percentage-change-calculator': return <PercentageCalculators initialMode="change" />;
      case 'percentage-increase-calculator': return <PercentageCalculators initialMode="increase" />;
      case 'percentage-decrease-calculator': return <PercentageCalculators initialMode="decrease" />;
      case 'percentage-difference-calculator': return <PercentageCalculators initialMode="difference" />;
      case 'finding-the-whole-from-a-percentage': return <PercentageCalculators initialMode="find-whole" />;
      case 'percentage-error-calculator': return <PercentageCalculators initialMode="error" />;
      case 'ratio-to-percentage':
      case 'ratio-to-percentage-calculator': return <PercentageCalculators initialMode="ratio-to-pct" />;
      case 'decimal-to-percentage':
      case 'decimal-to-percentage-calculator': return <PercentageCalculators initialMode="dec-to-pct" />;
      case 'tips-and-gratuity-calculator':
      case 'tip-calculator': return <TipCalculator />;
      case 'sale-discount-calculator':
      case 'discount-calculator': return <DiscountCalculator />;
      case 'mean-median-mode-calculator': return <StatisticsCalculators initialMode="descriptive" />;
      case 'standard-deviation-calculator': return <StatisticsCalculators initialMode="standard-deviation" />;
      case 'variance-calculator': return <StatisticsCalculators initialMode="variance" />;
      case 'quartile-calculator': return <StatisticsCalculators initialMode="quartiles" />;
      case 'interquartile-range-iqr': return <StatisticsCalculators initialMode="quartiles" />;
      case 'outlier-calculator': return <StatisticsCalculators initialMode="outliers" />;
      case 'box-plot-calculator': return <StatisticsCalculators initialMode="quartiles" />;
      case 'probability-calculator': return <ProbabilityCalculators initialMode="basic" />;
      case 'permutation-and-combination': return <ProbabilityCalculators initialMode="permutation" />;
      case 'bayes-theorem-calculator': return <ProbabilityCalculators initialMode="bayes" />;
      case 'normal-distribution-calculator': return <DistributionCalculators initialMode="normal" />;
      case 'z-score-calculator': return <DistributionCalculators initialMode="z-score" />;
      case 'binomial-distribution-calculator': return <DistributionCalculators initialMode="binomial" />;
      case 'expected-value-calculator': return <DistributionCalculators initialMode="expected-value" />;
      case 'correlation-coefficient-calculator': return <CorrelationCalculator />;
      case 't-test-calculator': return <InferentialStatsCalculators initialMode="t-test" />;
      case 'chi-square-calculator': return <InferentialStatsCalculators initialMode="chi-square" />;
      case 'confidence-interval-calculator': return <InferentialStatsCalculators initialMode="confidence-interval" />;
      case 'area-of-a-circle-calculator': return <GeometryCalculators initialMode="circle-area" />;
      case 'circumference-of-a-circle': return <GeometryCalculators initialMode="circumference" />;
      case 'area-of-a-triangle': return <GeometryCalculators initialMode="triangle-area" />;
      case 'pythagorean-theorem-calculator': return <GeometryCalculators initialMode="pythagorean" />;
      case 'volume-of-a-cylinder': return <GeometryCalculators initialMode="cylinder-volume" />;
      case 'volume-of-a-cone': return <GeometryCalculators initialMode="cone-volume" />;
      case 'volume-of-a-sphere': return <GeometryCalculators initialMode="sphere-volume" />;
      case 'surface-area-of-a-sphere': return <GeometryCalculators initialMode="sphere-surface" />;
      case 'area-of-a-rectangle': return <GeometryCalculators initialMode="rectangle-area" />;
      case 'perimeter-of-a-rectangle': return <GeometryCalculators initialMode="rectangle-perimeter" />;
      case 'area-of-a-trapezoid': return <GeometryCalculators initialMode="trapezoid-area" />;
      case 'area-of-a-parallelogram': return <GeometryCalculators initialMode="parallelogram-area" />;
      case 'area-of-a-rhombus': return <GeometryCalculators initialMode="rhombus-area" />;
      case 'interior-angle-calculator': return <GeometryCalculators initialMode="interior-angle" />;
      case 'polygon-diagonal-calculator': return <GeometryCalculators initialMode="polygon-diagonal" />;
      case 'distance-formula-calculator': return <GeometryCalculators initialMode="distance-formula" />;
      case 'midpoint-formula-calculator': return <GeometryCalculators initialMode="midpoint-formula" />;
      case 'slope-of-a-line-calculator': return <GeometryCalculators initialMode="slope-formula" />;
      case 'circle-equation-solver': return <GeometryCalculators initialMode="circle-equation" />;
      case 'ellipse-area-calculator': return <GeometryCalculators initialMode="ellipse-area" />;
      case 'sector-area-calculator': return <GeometryCalculators initialMode="sector-area" />;
      case 'arc-length-calculator': return <GeometryCalculators initialMode="arc-length" />;
      case '3d-distance-calculator': return <GeometryCalculators initialMode="distance-3d" />;
      case 'volume-of-a-cube': return <GeometryCalculators initialMode="cube-volume" />;
      case 'surface-area-of-a-cube': return <GeometryCalculators initialMode="cube-surface-area" />;
      case 'volume-of-a-rectangular-prism': return <GeometryCalculators initialMode="rect-prism-volume" />;
      case 'surface-area-of-a-rectangular-prism': return <GeometryCalculators initialMode="rect-prism-surface" />;
      case 'volume-of-a-pyramid': return <GeometryCalculators initialMode="pyramid-volume" />;
      case 'surface-area-of-a-cone': return <GeometryCalculators initialMode="cone-surface-area" />;
      case 'area-of-a-hexagon': return <GeometryCalculators initialMode="area-of-hexagon" />;
      case 'trigonometry-calculator-sin-cos-tan':
      case 'trigonometry-calculator': return <TrigonometryCalculators initialMode="basic" />;
      case 'inverse-trig-calculator': return <TrigonometryCalculators initialMode="inverse" />;
      case 'law-of-sines-calculator': return <TrigonometryCalculators initialMode="law-of-sines" />;
      case 'law-of-cosines-calculator': return <TrigonometryCalculators initialMode="law-of-cosines" />;
      case 'degrees-to-radians': return <TrigonometryCalculators initialMode="angle-conversion" />;
      case 'radians-to-degrees': return <TrigonometryCalculators initialMode="angle-conversion" />;
      case 'spherical-coordinates-converter': return <CoordinateCalculators initialMode="spherical-to-cartesian" />;
      case 'cylindrical-coordinates-converter': return <CoordinateCalculators initialMode="cylindrical-to-cartesian" />;
      case 'logarithm-calculator': return <LogarithmCalculator initialMode="custom" />;
      case 'natural-logarithm-calculator': return <LogarithmCalculator initialMode="natural" />;
      case 'common-logarithm-calculator': return <LogarithmCalculator initialMode="common" />;
      case 'binary-logarithm-calculator': return <LogarithmCalculator initialMode="binary" />;
      case 'congruent-triangles-solver': return <TriangleRelationshipCalculators />;
      case 'similar-triangles-calculator': return <TriangleRelationshipCalculators />;
      case 'area-of-a-pentagon': return <GeometryCalculators initialMode="area-of-pentagon" />;
      case 'volume-of-a-torus': return <GeometryCalculators initialMode="volume-of-torus" />;
      case 'surface-area-of-a-cylinder': return <GeometryCalculators initialMode="cylinder-surface" />;
      case 'regular-polygon-area': return <GeometryCalculators initialMode="regular-polygon-area" />;
      case 'coordinate-geometry-solver': return <GeometryCalculators initialMode="coordinate-geometry-solver" />;
      case 'force-calculator-f-ma': return <PhysicsCalculators initialMode="force" />;
      case 'momentum-calculator': return <PhysicsCalculators initialMode="momentum" />;
      case 'kinetic-energy-calculator': return <PhysicsCalculators initialMode="kinetic-energy" />;
      case 'potential-energy-calculator': return <PhysicsCalculators initialMode="potential-energy" />;
      case 'work-and-power-calculator': return <PhysicsCalculators initialMode="work-power" />;
      case 'free-fall-calculator': return <PhysicsCalculators initialMode="free-fall" />;
      case 'projectile-motion-calculator': return <PhysicsCalculators initialMode="projectile-motion" />;
      case 'centripetal-force':
      case 'centripetal-force-calculator': return <PhysicsCalculators initialMode="centripetal-force" />;
      case 'density-calculator': return <PhysicsCalculators initialMode="density" />;
      case 'pressure-calculator': return <PhysicsCalculators initialMode="pressure" />;
      case 'buoyancy-calculator-archimedes': return <PhysicsCalculators initialMode="buoyancy" />;
      case 'gas-laws-calculator-pv-nrt': return <PhysicsCalculators initialMode="gas-laws" />;
      case 'wavelength-and-frequency':
      case 'wavelength-frequency-calculator':
      case 'wavelength-to-frequency-calculator':
      case 'frequency-to-wavelength-calculator':
      case 'wavelength-frequency': return <PhysicsCalculators initialMode="wavelength-frequency" />;
      case 'snells-law-refraction':
      case 'snells-law-calculator':
      case 'refraction-calculator': return <PhysicsCalculators initialMode="snells-law" />;
      case 'doppler-effect-calculator': return <PhysicsCalculators initialMode="doppler-effect" />;
      case 'heat-transfer-calculator':
      case 'thermal-energy-calculator': return <PhysicsCalculators initialMode="heat-transfer" />;
      case 'specific-heat-capacity':
      case 'specific-heat-calculator':
      case 'specific-heat-capacity-calculator': return <PhysicsCalculators initialMode="specific-heat" />;
      case 'torque-calculator': return <PhysicsCalculators initialMode="torque" />;
      case 'friction-coefficient':
      case 'friction-calculator':
      case 'friction-coefficient-calculator': return <PhysicsCalculators initialMode="friction" />;
      case 'angular-velocity-calculator': return <PhysicsCalculators initialMode="angular-velocity" />;
      case 'hookes-law-spring-force':
      case 'hookes-law-calculator':
      case 'spring-force-calculator': return <PhysicsCalculators initialMode="hookes-law" />;
      case 'mass-energy-equivalence-e-mc2':
      case 'mass-energy-equivalence-calculator':
      case 'e-mc2-calculator': return <PhysicsCalculators initialMode="mass-energy" />;
      case 'half-life-calculator': return <PhysicsCalculators initialMode="half-life" />;
      case 'escape-velocity-calculator': return <PhysicsCalculators initialMode="escape-velocity" />;
      case 'ohms-law-calculator-v-ir': return <ElectricityCalculators initialMode="ohms-law" />;
      case 'electrical-power-calculator': return <ElectricityCalculators initialMode="power" />;
      case 'capacitance-calculator': return <ElectricityCalculators initialMode="capacitance" />;
      case 'inductance-calculator': return <ElectricityCalculators initialMode="inductance" />;
      case 'profit-margin-calculator': return <div className="max-w-md mx-auto"><StandardCalculator /></div>;
      default: return <div className="space-y-6"><div className="bg-slate-50 p-12 rounded-3xl text-center border-2 border-dashed border-slate-200"><CalcIcon size={48} className="mx-auto text-slate-300 mb-4" /><h3 className="text-xl font-bold text-slate-400 font-mono">Precision Logic Module: {slug}</h3><p className="text-slate-400 mt-2">Specialized interface loading...</p></div><StandardCalculator /></div>;
    }
  };

  return (
    <div className="pb-20">
      {/* breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-6 border-b border-slate-100 mb-8">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Link to="/" className="hover:text-[var(--color-primary)]">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/categories/${category.slug}`} className="hover:text-[var(--color-primary)]">{category.name}</Link>
          <ChevronRight size={14} />
          <span className="text-slate-900">{name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h1 className="text-4xl lg:text-5xl font-black mb-4">{name} — Free Online Tool</h1>
          <div className="ad-slot ad-leaderboard mb-12">Advertisement</div>

          <section id="calculator" className="mb-20 scroll-mt-24">
            {renderCalculator()}
          </section>

          <div className="ad-slot ad-leaderboard mb-20">Advertisement</div>

          {/* Content Block */}
          <div className="prose prose-slate max-w-none space-y-16">
            <section id="intro" className="scroll-mt-24">
              <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
                <Icon name="Info" className="text-[var(--color-accent)]" /> Introduction to {name}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">{content?.intro}</p>
            </section>

            <section id="how-to" className="bg-slate-900 text-white p-10 rounded-3xl scroll-mt-24">
              <h2 className="text-3xl font-black mb-8 flex items-center gap-3">
                <CheckCircle2 className="text-[var(--color-accent)]" /> How to Use This Calculator
              </h2>
              <ol className="grid gap-6">
                {content?.howTo?.map((step, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-black text-[var(--color-accent)]">
                      {idx + 1}
                    </span>
                    <span className="text-slate-300 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section id="formula" className="scroll-mt-24">
              <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
                <BookOpen className="text-[var(--color-primary)]" /> Formula & Methodology
              </h2>
              <div className="bg-slate-50 p-8 rounded-2xl border-l-4 border-[var(--color-primary)]">
                <div className="text-xl font-mono p-4 bg-white border border-slate-200 rounded-lg mb-6 shadow-inner text-center">
                  {content?.formula}
                </div>
                <p className="text-slate-600">{content?.intro?.split('.').slice(0, 2).join('. ') + '.'}</p>
              </div>
            </section>

            <section id="example" className="scroll-mt-24">
              <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
                <Icon name="Lightbulb" className="text-yellow-500" /> Worked Example
              </h2>
              <p className="p-8 bg-blue-50/50 rounded-2xl italic text-slate-700 leading-relaxed border border-blue-100">
                "{content?.example}"
              </p>
            </section>

            <section id="faq" className="scroll-mt-24">
              <h2 className="text-3xl font-black mb-10 flex items-center gap-3">
                <HelpCircle className="text-[var(--color-accent)]" /> Frequently Asked Questions
              </h2>
              <div className="grid gap-8">
                {content?.faq?.map((item, idx) => (
                  <div key={idx} className="card shadow-none bg-white">
                    <h3 className="text-xl font-bold mb-3 text-slate-900 underline decoration-slate-200 decoration-2 underline-offset-4">
                      {item.q}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="sticky top-24 space-y-8">
            <div className="ad-slot ad-rectangle">Advertisement</div>
            
            <div className="card bg-slate-900 border-none shadow-xl text-white">
              <h3 className="text-lg font-bold mb-6 text-[var(--color-accent)] uppercase tracking-wider">Related Calculators</h3>
              <div className="grid gap-3">
                {['BMI Chart', 'Ideal Weight', 'TDEE Calculator', 'BMR Calculator', 'Calorie Counter', 'Body Fat %'].map((tool, idx) => (
                  <Link 
                    key={idx} 
                    to="/calculators/bmi-calculator"
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all font-medium text-sm group"
                  >
                    {tool}
                    <ChevronRight size={14} className="text-slate-500 group-hover:text-white transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="card bg-emerald-600 text-white border-none shadow-xl">
              <h3 className="text-xl font-bold mb-3 flex items-center gap-2 animate-pulse"><Lightbulb size={20} /> Pro Tip</h3>
              <p className="text-emerald-50 text-sm leading-relaxed">
                Consistency is key. Use the same measurements and input methods to track your performance over time effectively.
              </p>
            </div>

            <div className="ad-slot h-[600px] w-full max-w-[160px] mx-auto flex items-center justify-center border-dashed border-2">
              <span className="rotate-90 text-[10px] uppercase font-bold tracking-widest text-slate-300">Skyscraper Ad Slot</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
