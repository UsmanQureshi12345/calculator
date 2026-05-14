export interface ToolContent {
  intro: string;
  howTo: string[];
  formula: string;
  example: string;
  tips: string[];
  faq: { q: string; a: string }[];
}

export const CALCULATOR_CONTENT: Record<string, ToolContent> = {
  'bmi-calculator': {
    intro: "The BMI Calculator is a standard screening tool used to estimate if a person has a healthy body weight for their height. Body Mass Index (BMI) is a simple numerical measure that categorizes individuals into weight ranges such as underweight, healthy weight, overweight, and obesity. While BMI does not directly measure body fat, it is widely used by healthcare professionals and individuals as an initial indicator of health risks associated with body weight.",
    howTo: [
      "Select your gender (optional, as the basic formula is the same).",
      "Enter your height in centimeters (cm) or feet/inches.",
      "Enter your weight in kilograms (kg) or pounds (lbs).",
      "Click the 'Calculate BMI' button.",
      "Review your BMI score and the corresponding WHO category.",
      "Consult the provided table to see where you fall on the health spectrum."
    ],
    formula: "BMI is calculated by dividing an individual's weight in kilograms by the square of their height in meters. The standard formula is: BMI = weight (kg) / [height (m)]². For imperial units, the formula is: BMI = 703 × weight (lbs) / [height (in)]².",
    example: "Suppose a person weighs 75 kg and stands 180 cm (1.8 meters) tall. The calculation would be: 75 / (1.8 * 1.8) = 75 / 3.24 = 23.15. A BMI of 23.15 is considered within the 'Healthy Weight' range according to the World Health Organization.",
    tips: [
      "BMI is not a diagnostic tool; it doesn't account for muscle mass vs. fat mass.",
      "Athletes and elderly individuals may find BMI less accurate.",
      "Always use reliable scales and a stadiometer for accurate measurements."
    ],
    faq: [
      { q: "What is a healthy BMI range?", a: "For most adults, a healthy BMI is between 18.5 and 24.9. Scores below 18.5 suggest underweight, while scores above 25 indicate overweight." },
      { q: "Does BMI differ for men and women?", a: "The basic BMI formula is the same for men and women, although fat distribution and body composition can differ by gender." },
      { q: "Can BMI measure body fat?", a: "No, BMI only measures weight relative to height. It does not measure body fat percentage or distribution directly." },
      { q: "Is BMI accurate for children?", a: "BMI is calculated differently for children and adolescents using age-and-sex-specific percentiles." },
      { q: "What are the risks of a high BMI?", a: "A high BMI is associated with an increased risk of chronic conditions like type 2 diabetes, heart disease, and high blood pressure." },
      { q: "What should I do if my BMI is high?", a: "A high BMI score is a signal to consult with a healthcare provider to discuss weight management and overall health screening." }
    ]
  },
  'mortgage-calculator': {
    intro: "Our Mortgage Calculator is designed to help prospective homebuyers estimate their monthly mortgage payments and total interest costs. Financing a home is one of the most significant financial decisions you'll ever make, and understanding the impact of interest rates, loan terms, and down payments is crucial. This tool provides a professional-grade amortization breakdown, allowing you to see exactly how much of each payment goes toward principal versus interest over the life of the loan.",
    howTo: [
      "Enter the total purchase price of the home.",
      "Input your down payment amount (either in dollars or percentage).",
      "Specify the annual interest rate offered by your lender.",
      "Select the loan term (typical options are 15 or 30 years).",
      "Click 'Calculate' to see your monthly principal and interest payment.",
      "Explore the amortization table to see the long-term cost of the loan."
    ],
    formula: "The monthly mortgage payment is calculated using the formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ]. Where M is the total monthly payment, P is the principal loan amount, i is the monthly interest rate (annual rate divided by 12), and n is the total number of months (years multiplied by 12).",
    example: "If you borrow $300,000 at a 6% annual interest rate for 30 years: P = 300,000, i = 0.005 (0.06/12), and n = 360. The monthly payment (M) would be approximately $1,798.65. Over 30 years, you would pay a total of $647,514, including $347,514 in interest.",
    tips: [
      "Remember that this calculator excludes property taxes, PMI, and homeowners insurance.",
      "A shorter loan term (e.g., 15 years) significantly reduces the total interest paid.",
      "Consider getting pre-approved to understand your actual available interest rate."
    ],
    faq: [
      { q: "What is included in a monthly mortgage payment?", a: "Standard mortgage payments include Principal and Interest. Many homeowners also pay Property Taxes and Insurance monthly into an escrow account (PITI)." },
      { q: "How does the down payment affect my loan?", a: "A larger down payment reduces the principal amount you need to borrow, which lowers your monthly payment and total interest paid." },
      { q: "What is private mortgage insurance (PMI)?", a: "If your down payment is less than 20%, lenders usually require PMI to protect themselves if you default on the loan." },
      { q: "Can I pay off my mortgage early?", a: "Yes, making extra principal payments can shorten your loan term and save you thousands in interest, provided your loan has no prepayment penalties." },
      { q: "How are interest rates determined?", a: "Lenders set rates based on the economy, inflation, and your individual credit score and debt-to-income ratio." },
      { q: "What is an amortization schedule?", a: "It's a table showing each payment over the life of the loan, detailing how much goes to interest and how much reduces the principal balance." }
    ]
  },
  'long-addition-calculator': {
    intro: "The Long Addition Calculator is a step-by-step tool designed to help students and educators visualize the process of adding large numbers. By breaking down the addition into columns—units, tens, hundreds, and so on—this calculator mimics the classical method taught in schools. It provides a crystal-clear representation of the carrying process, ensuring that each step of the calculation is easy to follow and understand.",
    howTo: [
      "Enter the first number in the top field.",
      "Enter the second number in the bottom field.",
      "You can add more rows if needed (in some versions).",
      "Click 'Calculate' to see the vertical arrangement.",
      "Observe the 'carrying' digits displayed above the top row.",
      "Read the final sum at the bottom of the vertical stack."
    ],
    formula: "Long addition follows the standard arithmetic sum property: A + B = C. The methodology involves right-to-left column addition. If a column sum exceeds 9, the 'tens' digit is carried over to the next column on the left.",
    example: "To add 456 + 789: Start with the units (6+9=15). Write 5 and carry 1. Tens: 5+8+1(carry)=14. Write 4 and carry 1. Hundreds: 4+7+1(carry)=12. The final result is 1,245.",
    tips: [
      "Always align your numbers by the right-most digit.",
      "Don't forget to include the carried digits in your column sums.",
      "Work from right to left (units to millions)."
    ],
    faq: [
      { q: "Why is it called long addition?", a: "It's called long addition because the numbers are stacked vertically, often creating a 'long' column of figures." },
      { q: "Does this work for decimals?", a: "Yes, this tool can handle decimal points by aligning them vertically before starting the addition." },
      { q: "What is 'carrying' in addition?", a: "Carrying happens when a column sum is 10 or greater. The extra value is moved to the next higher place value column." },
      { q: "How many numbers can I add at once?", a: "Technically any number, but this tool specializes in two-number vertical visualization for clarity." },
      { q: "Is long addition still taught in schools?", a: "Yes, it is the primary method taught for understanding place value and basic arithmetic logic." },
      { q: "Can I use this for negative numbers?", a: "While long addition is typically for positive integers, the math remains valid for subtraction by adding negatives." }
    ]
  },
  'modulo-calculator': {
    intro: "Our Modulo Calculator (Mod Calculator) finds the remainder of a division between two integers. In mathematics and computer science, the modulo operation returns the amount 'left over' when one number is divided by another. This tool is essential for programmers working on circular logic, cryptographic calculations, or simply finding multiples and patterns in sets of numbers.",
    howTo: [
      "Enter the Dividend (the number being divided).",
      "Enter the Divisor (the number to divide by).",
      "Click 'Calculate Modulo'.",
      "Review the Remainder (the result of the mod operation).",
      "Check the Quotient and visual explanation provided below the result."
    ],
    formula: "The modulo formula is: r = a - (n × floor(a / n)), where 'a' is the dividend, 'n' is the divisor, and 'r' is the remainder. In most programming languages, this is represented as a % n.",
    example: "For 17 mod 5: 17 divided by 5 is 3 with a remainder of 2. Mathematicallly: 17 = (3 × 5) + 2. Thus, 17 mod 5 = 2.",
    tips: [
      "The result of a mod operation is always less than the divisor.",
      "Modulo 2 is the standard way to check if a number is even (0) or odd (1).",
      "Division by zero is undefined and will return an error."
    ],
    faq: [
      { q: "What does modulo mean?", a: "Modulo is the mathematical operation that finds the remainder when one integer is divided by another." },
      { q: "What is the difference between mod and remainder?", a: "For positive numbers, they are identical. For negative numbers, different mathematical conventions exist (floored vs. truncated)." },
      { q: "Where is modulo used in real life?", a: "It's used in clocks (mod 12), computer graphics, security algorithms, and identifying patterns." },
      { q: "Can I use decimal numbers?", a: "While technically possible (modulo as a real number), it is most commonly used and accurate with integers." },
      { q: "What happens if the divisor is larger than the dividend?", a: "The result is simply the dividend. For example, 3 mod 10 is 3." },
      { q: "Is 0 mod anything valid?", a: "Yes, 0 mod n is always 0, as 0 divided by any number leaves no remainder." }
    ]
  },
  'significant-figures-calculator': {
    intro: "The Significant Figures Calculator is a precision tool used for scientific data analysis. It helps users count the number of significant digits in a measurement and round numbers to a specific degree of accuracy. Following standard scientific rules, this tool ensures your calculations maintain the appropriate level of uncertainty dictated by your instrumentation.",
    howTo: [
      "Enter the number you wish to analyze.",
      "View the 'Significant Figures Count' display instantly.",
      "Enter a target number of sig figs for rounding (optional).",
      "Review the rounded result and scientific notation equivalent.",
      "Read the breakdown of which digits are significant and why."
    ],
    formula: "The rules for sig figs: 1) All non-zero digits are significant. 2) Zeros between non-zeros are significant. 3) Leading zeros are NOT significant. 4) Trailing zeros in a decimal are significant. 5) Trailing zeros with no decimal are ambiguous (usually not significant).",
    example: "For the number 0.00450: The leading zeros are placeholders. The digits 4, 5, and the trailing 0 are significant. Total count: 3 significant figures.",
    tips: [
      "Always include decimal points to clarify significance for trailing zeros.",
      "Leading zeros never count as significant figures.",
      "Scientific notation is the clearest way to express significant figures."
    ],
    faq: [
      { q: "Why are significant figures important?", a: "They prevent you from overstating the precision of your measurements in scientific calculations." },
      { q: "Does 100 have 1 or 3 sig figs?", a: "Without a decimal point, it is ambiguous but usually treated as 1. 100. (with a dot) has 3." },
      { q: "How do I count sig figs in 0.050?", a: "There are 2 sig figs: the 5 and the trailing 0. The zeros before the 5 are placeholders." },
      { q: "Are exact numbers significant?", a: "Exact numbers (like counting 5 apples) have an infinite number of significant figures." },
      { q: "How do I round to 3 sig figs?", a: "Identify the 3rd significant digit, look at the next digit to decide whether to round up, and replace subsequent positions with placeholders." },
      { q: "What is scientific notation's role?", a: "It removes ambiguity by showing exactly which digits are significant in the mantissa." }
    ]
  },
  'numbers-to-words-converter': {
    intro: "The Numbers to Words Converter is a practical tool used for writing checks, legal documents, and educational practice. It converts any numerical input into its corresponding English word representation instantly. This tool handles large numbers into the quadrillions, ensuring accuracy in financial and formal writing where spelling out digits is required to prevent ambiguity or tampering.",
    howTo: [
      "Enter any positive or negative integer in the input field.",
      "Click 'Convert to Words'.",
      "Observe the result in the display box.",
      "Use the 'Copy' button to paste the result into your document or check.",
      "Note the capitalization and standard English numbering conventions used."
    ],
    formula: "Number-to-word conversion follows the standard English grouping system based on powers of 1000 (thousand, million, billion, etc.). The methodology involves breaking the number into three-digit chunks and applying the appropriate scale labels.",
    example: "Entering 12,345 returns 'twelve thousand three hundred forty-five'. Entering 1,000,000 returns 'one million'.",
    tips: [
      "Commonly used when writing checks to prevent alteration of the numeric amount.",
      "Great for young students learning how to spell large numbers.",
      "The tool uses Americans standard naming conventions (short scale)."
    ],
    faq: [
      { q: "How high can this converter go?", a: "Our tool supports numbers up to the quadrillions comfortably." },
      { q: "Does it support decimals?", a: "Standard version focuses on integers. For financial use, decimals are usually expressed as 'and XX/100'." },
      { q: "Why use words for numbers on checks?", a: "It is a security feature; words are much harder to alter than numerical digits." },
      { q: "Is 'and' used after hundreds?", a: "In American English, 'and' is typically omitted or reserved for decimals. In British English, it is often included." },
      { q: "Can it handle negative numbers?", a: "Yes, it prefixes the result with 'negative'." },
      { q: "Is zero supported?", a: "Yes, entering 0 will result in the word 'zero'." }
    ]
  },
  'rounding-calculator': {
    intro: "The Rounding Calculator simplifies numerical values while maintaining a predictable level of accuracy. Whether you need to round to the nearest whole number, tenth, or thousandth, this tool applies standard mathematical rounding rules (round half up) to give you the most precise estimate. Ideal for financial budgeting, scientific estimations, and educational homework verification.",
    howTo: [
      "Enter the decimal or integer you wish to round.",
      "Select the desired precision level (e.g., Hundredth 0.01).",
      "Observe the result update instantly in the dark display box.",
      "Compare the result with the floored and ceiled values shown below.",
      "Adjust the input to see how different values are affected by the rounding logic."
    ],
    formula: "Standard rounding (round half up) follows the rule: if the digit to the right of the rounding place is 5 or greater, add 1 to the digit in the rounding place. If it is less than 5, leave the digit as is. All digits to the right are then discarded.",
    example: "Rounding 123.456 to the nearest tenth (0.1): The hundredths digit is 5, so we round the tenths digit (4) up to 5. Result: 123.5.",
    tips: [
      "Always round your final answer, not intermediate steps, to maintain precision.",
      "Be aware of the specific rounding conventions (e.g., banks sometimes use 'round half to even').",
      "Whole number rounding is equivalent toRounding to the nearest 1."
    ],
    faq: [
      { q: "What are the common rounding rules?", a: "The most common is 'round half up', where 0.5 becomes 1. Other methods include floor, ceil, and bankers' rounding." },
      { q: "How do I round to the nearest tenth?", a: "Look at the hundredths place. If it's 5 or more, add 1 to the tenths place." },
      { q: "Is rounding always 100% accurate?", a: "No, rounding by definition introduces a small error to make a number simpler to work with." },
      { q: "What does 'floor' mean in rounding?", a: "It means rounding down to the nearest integer, regardless of the decimal value." },
      { q: "What does 'ceil' mean?", a: "Short for ceiling, it means rounding up to the nearest integer always." },
      { q: "How many decimal places should I use?", a: "This depends on the required precision of your field (e.g., 2 for currency, 3-4 for science)." }
    ]
  },
  'long-subtraction-calculator': {
    intro: "The Long Subtraction Calculator provides a visual, step-by-step breakdown of how to subtract one large number from another using the classical regrouping (borrowing) method. This tool is instrumental for students learning place value and educators looking for a clear way to demonstrate subtraction across zeros and multiple digits.",
    howTo: [
      "Enter the larger number (minuend) in the top input.",
      "Enter the smaller number (subtrahend) in the bottom input.",
      "Click 'Calculate Subtraction'.",
      "Observe the vertical alignment of digits.",
      "Review the result at the bottom of the stack."
    ],
    formula: "Long subtraction follows the property A - B = C. The process involves right-to-left calculation. If a digit in a column is smaller than the digit below it, 1 is 'borrowed' from the column to the left (regrouping).",
    example: "To subtract 1,000 - 456: Since 0 < 6, we borrow from the hundreds. The top row effectively becomes 9-9-10 in place of 1,0-0. The result is 544.",
    tips: [
      "Always put the larger number on top for standard results.",
      "Align numbers by their right-most digits.",
      "Carefully track borrowed values in the next column over."
    ],
    faq: [
      { q: "What is regrouping?", a: "Regrouping (or borrowing) is the process of taking 10 from a higher place value to assist a lower place value column during subtraction." },
      { q: "Can I subtract a larger number from a smaller one?", a: "Yes, but the result will be a negative number. This tool handles negative results automatically." },
      { q: "How do I subtract across zeros?", a: "You must continue borrowing from the first non-zero digit to the left until you reach the current column." },
      { q: "Is this tool mobile friendly?", a: "Yes, our vertical layout adjusts to fit any screen size perfectly." },
      { q: "What are the parts of subtraction?", a: "The top number is the minuend, the number being subtracted is the subtrahend, and the result is the difference." },
      { q: "Why use long subtraction vertically?", a: "Vertical stacking makes it much easier to manage regrouping and see the relationship between place values." }
    ]
  },
  'scientific-notation-calculator': {
    intro: "The Scientific Notation Calculator is a dual-purpose tool that converts standard decimal numbers into scientific notation (m × 10ⁿ) and E-notation. It's an indispensable resource for chemistry, physics, and engineering students who deal with extremely large values (like the speed of light) or extremely small measurements (like the diameter of an atom).",
    howTo: [
      "Enter a decimal number (e.g. 0.0000005) or a power of 10 number (e.g. 5,000,000).",
      "The tool instantly updates both Scientific and E-notation formats.",
      "Review the 'm' (mantissa) and 'n' (exponent) values provided.",
      "Use the reference guide below to understand positive vs. negative exponents."
    ],
    formula: "Scientific notation: m × 10ⁿ. Where |m| is between 1 and 10. n is positive for decimal shifts to the right (large numbers) and negative for decimal shifts to the left (small numbers).",
    example: "For 0.005: Shift decimal 3 places right to get 5. Since we moved right, n = -3. Result: 5 × 10⁻³.",
    tips: [
      "Leading zeros in scientific notation are unnecessary.",
      "E-notation (e.g., 5e-3) is the digital version used in programming and spreadsheets.",
      "Make sure your mantissa has at least one significant figure."
    ],
    faq: [
      { q: "What is m and n?", a: "m is the mantissa (the base number) and n is the exponent (the power of 10)." },
      { q: "Why 10 as the base?", a: "Our counting system is decimal (base-10), making it the most efficient way to scale place values." },
      { q: "What is E-notation?", a: "It's a shorthand where 'E' stands for 'times 10 to the power of'. It's common in calculators and computers." },
      { q: "Does this handle negative numbers?", a: "Yes, the sign of the number is preserved in the mantissa." },
      { q: "What is a light year in scientific notation?", a: "Approximately 9.461 × 10¹² kilometers." },
      { q: "How to read negative exponents?", a: "A negative exponent indicates a very small number, specifically 1 divided by 10 to that power." }
    ]
  },
  'absolute-value-calculator': {
    intro: "The Absolute Value Calculator finds the distance of a number from zero on a number line, regardless of its direction. Additionally, it calculates the 'Absolute Difference', which represents the non-negative distance between two specific points. This tool is vital for algebra, geometry, and statistical error analysis where the magnitude of a value is more important than its sign.",
    howTo: [
      "Enter Number A in the first field.",
      "Enter Number B in the second field.",
      "Review the individual absolute values |A| and |B|.",
      "Observe the final Absolute Difference |A - B| in the large display area.",
      "Read the interpretation of the result as a physical distance."
    ],
    formula: "Absolute Value: |x| = x if x ≥ 0, |x| = -x if x < 0. Absolute Difference: |A - B|.",
    example: "The absolute value of -15 is 15. The absolute difference between -15 and 20 is |(-15) - 20| = |-35| = 35.",
    tips: [
      "Absolute value is always non-negative (zero or positive).",
      "Think of absolute value as the 'strength' or 'magnitude' of a number.",
      "Absolute difference is the standard way to measure distance in 1D space."
    ],
    faq: [
      { q: "Can absolute value be negative?", a: "No, by definition distance cannot be negative." },
      { q: "What is |0|?", a: "The absolute value of zero is zero." },
      { q: "Why use this in math?", a: "It simplifies operations where signs are inconvenient, such as distance or square roots." },
      { q: "What is the absolute difference?", a: "It's the positive distance between two numbers, calculated as the absolute value of their subtraction." },
      { q: "How is it written?", a: "It's denoted by two vertical bars: |x|." },
      { q: "Does order matter in absolute difference?", a: "No, |A - B| is always equal to |B - A|." }
    ]
  },
  'long-multiplication-calculator': {
    intro: "The Long Multiplication Calculator is a comprehensive tool that visualizes the traditional vertical multiplication method. By showing partial products and placeholders, it helps students grasp the complexity of multiplying multi-digit numbers. It breaks down the process into manageable single-digit multiplication and addition steps, making advanced arithmetic intuitive and clear.",
    howTo: [
      "Enter the multiplicand (top number).",
      "Enter the multiplier (bottom number).",
      "Click 'Calculate Long Multiplication'.",
      "Observe the partial products generated for each digit of the multiplier.",
      "Read the final sum representing the total product."
    ],
    formula: "A × B = P. Long multiplication uses the distributive property: A × (d1 + d2 + d3) where d represents shifted digits of B.",
    example: "For 123 × 45: First, calculate 123 × 5 = 615. Then calculate 123 × 40 = 4920. Add them: 615 + 4920 = 5,535.",
    tips: [
      "Always include zeros as placeholders when multiplying by tens, hundreds, etc.",
      "Work from right to left using the bottom number's digits.",
      "Double check your carrying additions in each partial product."
    ],
    faq: [
      { q: "What is a partial product?", a: "It's the result of multiplying the entire top number by a single digit of the bottom number." },
      { q: "Why add zeros in the second row?", a: "The zero acts as a placeholder because you are multiplying by a number in the 'tens' place, not the 'ones'." },
      { q: "Can this handle negative numbers?", a: "Yes, standard multiplication rules apply: negative × negative = positive." }
    ]
  },
  'long-division-calculator-with-decimals': {
    intro: "The Long Division Calculator with Decimals is designed for precision. It carries out division beyond the remainder, bringing the result to a specified number of decimal places. This is essential for financial calculations, scientific unit conversions, and any scenario where 'leftovers' must be expressed as a precise fractional amount.",
    howTo: [
      "Enter the dividend and divisor.",
      "Select 'Decimal' mode if not already active.",
      "Calculate to see the result expressed as a decimal.",
      "Review the visual representation of the division bracket."
    ],
    formula: "Dividend / Divisor = Quotient. In decimal mode, the process continues until the remainder is 0 or a recurring pattern is found.",
    example: "10 / 3 = 3.3333...",
    tips: [
      "Move the decimal point to the right to clear it from the divisor first.",
      "Add zeros to the dividend to continue dividing for more precision."
    ],
    faq: [
      { q: "When should I use decimal vs remainder?", a: "Use decimals for money or shared resources (like 10 liters of water), use remainders for items that cannot be split (like 10 eggs)." }
    ]
  },
  'long-division-calculator-with-remainders': {
    intro: "The Long Division Calculator with Remainders provides a classic step-by-step breakdown of polynomial or multi-digit integer division. It follows the standard DMSB (Divide, Multiply, Subtract, Bring down) cycle, ensuring that every piece of the calculation is visible and understandable for students and educators.",
    howTo: [
      "Input the dividend (number inside) and divisor (number outside).",
      "Click 'Calculate Division'.",
      "Observe the quotient at the top and the remainder below the final subtraction line.",
      "Read the summary to see the division in equation form."
    ],
    formula: "A = (Q × D) + R, where A is Dividend, D is Divisor, Q is Quotient, and R is Remainder.",
    example: "10 / 3 results in a quotient of 3 and a remainder of 1. (3 × 3) + 1 = 10.",
    tips: [
      "Divide the first digit of the dividend by the divisor first.",
      "Always check if the remainder is smaller than the divisor; if not, you can divide further."
    ],
    faq: [
      { q: "What is the remainder?", a: "The remainder is the integer amount left over after the maximum possible number of whole divisors is subtracted." }
    ]
  },
  'sum-calculator': {
    intro: "The Sum Calculator (Σ) is a powerhouse for statistical data entry. It quickly calculates the total sum, count, and average of a list of numbers. Whether you're totaling a grocery list, analyzing a set of test scores, or processing scientific measurements, this tool provides instant feedback without the need for complex spreadsheet formulas.",
    howTo: [
      "Paste or type your numbers into the text area (separated by spaces or commas).",
      "Review the Total Sum, Count, and Average cards.",
      "Use the Reset button to clear the data for a new calculation."
    ],
    formula: "Sum = Σxᵢ. Average = Sum / n.",
    example: "Summing 10, 20, 30: Total = 60. Count = 3. Average = 20.",
    tips: [
      "You can mixed formats like '10, 20 30'—the tool cleans inputs automatically.",
      "Use the average to find the 'center' of your data set."
    ],
    faq: [
      { q: "Is there a limit to how many numbers I can sum?", a: "Our tool handles thousands of data points efficiently within the browser." }
    ]
  },
  'place-value-calculator': {
    intro: "The Place Value Calculator reveals the hidden architecture of numbers. It labels every digit according to its positional significance, from trillions down to ten-thousandths. This tool is fundamental for students mastering the decimal system and adults looking to clarify large financial figures or precise measurements.",
    howTo: [
      "Input any number (includes large integers and decimals).",
      "Observe the breakdown of each digit in the interactive cards.",
      "Review the 'Expanded Form' string to see the mathematical sum representation."
    ],
    formula: "Value = Digit × 10^p, where p is the position relative to the decimal point.",
    example: "In 123, the 2 is 'Tens' because it's in the 10^1 position. Value = 2 × 10 = 20.",
    tips: [
      "The decimal point acts as the anchor between whole numbers and fractions.",
      "Every position to the left is 10x larger; every position to the right is 10x smaller."
    ],
    faq: [
      { q: "What is 'tens' vs 'tenths'?", a: "Tens (10) are whole parts left of the decimal; Tenths (0.1) are fractional parts right of the decimal." }
    ]
  },
  'expanded-form-calculator': {
    intro: "The Expanded Form Calculator breaks down numbers into their component parts by place value. It essentially turns a standard number into a mathematical addition problem, emphasizing the weight of each digit position. This is a key curriculum component for early math education and place value mastery.",
    howTo: [
      "Enter a number.",
      "View the addition-style breakdown in the highlighted display box.",
      "Read the place value labels to understand the weight of each digit."
    ],
    formula: "Standard Form → Sum of (Digit × Place Value).",
    example: "729 in expanded form is 700 + 20 + 9.",
    tips: [
      "Expanded form makes it much easier to perform mental addition of large numbers."
    ],
    faq: [
      { q: "Why use expanded form?", a: "It helps students understand place value and how large numbers are composed." }
    ]
  },
  'adding-machine-calculator': {
    intro: "The Adding Machine Calculator simulates the behavior of a physical desktop calculator or accountant's tape machine. It keeps a running tally of your inputs, allowing you to see a history of what was added. This is perfect for balancing checkbooks and totaling receipts where a record of each entry is required for verification.",
    howTo: [
      "Enter a number and press 'Add'.",
      "Watch the running tape display each entry with its sign.",
      "Review the 'Subtotal' at each step.",
      "Use the history to catch input errors without starting over."
    ],
    formula: "Running Total = Previous Total + Current Input.",
    example: "10 + 20 + (-5) = 25.",
    tips: [
      "Use negative numbers for subtractions or deductions."
    ],
    faq: [
      { q: "Can I save the tape?", a: "Currently, the tape resets when you refresh the page. Copy it if you need a record." }
    ]
  },
  'rounding-numbers-calculator': {
    intro: "Rounding Numbers Calculator is a specialized tool for rounding integers and decimals to various place values. It uses the standard 'half-up' convention to ensure consistent results across all mathematical and financial applications.",
    howTo: [
      "Enter your number.",
      "Select the rounding place (Thousands to Thousandths).",
      "Get the rounded value instantly."
    ],
    formula: "Standard Rounding Rule: If the digit to the right is 5 or more, round up.",
    example: "12.7 rounds to 13.",
    tips: [
      "Rounding to zero decimals is the same as rounding to the nearest whole number."
    ],
    faq: [
      { q: "What is half-up rounding?", a: "It is the method where 0.5 rounds up to the next integer." }
    ]
  },
  'lattice-multiplication-calculator': {
    intro: "The Lattice Multiplication Calculator is a visual breakdown tool for the multi-digit multiplication method that originated in ancient Hindu and Arabic mathematics. It uses a grid (or lattice) with diagonal bisectors to separate products of single digits, making the final addition process clearer and reducing errors during regrouping.",
    howTo: [
      "Enter the first number (top) and second number (side).",
      "Observe the 2x2 or NxM grid generated.",
      "Note how each box contains the product of two digits, separated diagonally into tens and ones.",
      "The final product is the sum of these values along the diagonal paths."
    ],
    formula: "Grid Method (Distributive Property visualized).",
    example: "For 45 × 32, create a 2x2 grid. 4×3=12, 5×3=15, 4×2=08, 5×2=10. sum diagonals to get 1,440.",
    tips: [
      "Lattice multiplication is an excellent visual alternative for students who struggle with the traditional 'carrying' method of multi-digit multiplication."
    ],
    faq: [
      { q: "Who invented this method?", a: "It was introduced to Europe by Fibonacci, but its origins are older." }
    ]
  },
  'math-equation-solver': {
    intro: "The Math Equation Solver is an algebraic assistant that helps you isolate variables and solve for x in linear equations. It provides a logical, line-by-line breakdown of the required steps, reinforcing the principles of balance—whatever is done to one side of the equation must be done to the other.",
    howTo: [
      "Enter a linear equation (e.g., 3x + 4 = 19).",
      "Click 'Solve'.",
      "Review the transformation steps provided.",
      "Interpret the final result where the variable x is isolated."
    ],
    formula: "Inverse Operations Method.",
    example: "3x + 4 = 19 => 3x = 15 => x = 5",
    tips: [
      "Make sure your equation is in standard linear form (ax + b = c) for the most accurate step-by-step guidance."
    ],
    faq: [
      { q: "Can it solve quadratics?", a: "Currently, it only solves linear equations. Quadratic support is planned." }
    ]
  },
  'check-writing-calculator': {
    intro: "The Check Writing Calculator converts numeric figures into the precise legal language required for banking instruments. It automatically formats dollars and cents into written English, helping ensure clarity and preventing fraud on physical checks.",
    howTo: [
      "Enter the numeric amount of the check.",
      "Input the payee's name.",
      "Review the generated 'legal line' and check visualization.",
      "Copy the written text onto your physical check."
    ],
    formula: "Numeric to Text mapping + Cents fractionalization.",
    example: "123.45 becomes 'One Hundred Twenty-Three and 45/100'.",
    tips: ["Always double check that the legal line matches the numeric box exactly."],
    faq: [{ q: "Why use 'and' before cents?", a: "It is the standard banking practice to separate the whole dollar amount from the fraction of a dollar." }]
  },
  'rounding-methods-calculator': {
    intro: "The Rounding Methods Calculator compares different mathematical approaches to simplifying numbers. Whether you need a strict floor for capacity planning or a ceiling for purchasing, this tool demonstrates how different algorithms (Ceil, Floor, Truncate) affect your data.",
    howTo: [
      "Enter a decimal number.",
      "Compare the results across different rounding methodologies.",
      "Select the one that fits your specific industry standard."
    ],
    formula: "Various algorithms: Round(x), Ceil(x), Floor(x), Truncate(x).",
    example: "For 1.9: Round=2, Ceil=2, Floor=1, Truncate=1.",
    tips: ["Use 'Floor' when you need to know the minimum guaranteed units."],
    faq: [{ q: "What is truncating?", a: "It is simply cutting off the decimals without looking at their value." }]
  },
  'round-to-nearest-multiple': {
    intro: "This tool rounds numbers to the closest specific interval. It's essential for manufacturing (rounding to box sizes), timing (rounding to 5-minute increments), and any stepped processes.",
    howTo: [
      "Enter the value you want to round.",
      "Specify the multiple (e.g., 5, 12, 0.25).",
      "Get the closest value that is divisible by that multiple."
    ],
    formula: "round(x / m) * m",
    example: "Round 123 to nearest 5: 125.",
    tips: ["Set multiple to 0.25 to round to the nearest quarter equivalent."],
    faq: [{ q: "Can I round down to the nearest multiple?", a: "Yes, use our Rounding Methods tool for strict floor rounding." }]
  },
  'absolute-difference-calculator': {
    intro: "The Absolute Difference Calculator measures the Euclidean distance between two points on a one-dimensional number line. It treats the difference as a magnitude, meaning the result is always positive regardless of the order of inputs.",
    howTo: [
      "Enter two numbers (A and B).",
      "The tool calculates |A - B|.",
      "View the positive distance between the values."
    ],
    formula: "|x - y|",
    example: "The absolute difference between 10 and 25 is 15.",
    tips: ["Useful for calculating errors or deviations from a target."],
    faq: [{ q: "Is difference always positive?", a: "In 'Absolute' terms, yes. Standard difference can be negative." }]
  },
  'standard-notation-calculator': {
    intro: "The Standard Notation Calculator converts complex numerical representations into their standard decimal form. It handles scientific notation and word-based numbers (like millions and billions), making them easy to read and use in secondary calculations.",
    howTo: [
      "Enter a number in scientific form (6.2e5) or words (5 million).",
      "Click Convert.",
      "Read the full standard notation result."
    ],
    formula: "Base × 10^exponent",
    example: "1.2e3 becomes 1,200.",
    tips: ["You can type '5.5 billion' and get the full number instantly."],
    faq: [{ q: "What is standard notation?", a: "It is the regular way of writing numbers with digits and commas." }]
  },
  'fractions-calculator': {
    intro: "The Fractions Calculator is a versatile tool for performing basic arithmetic operations with two or more fractions. It supports addition, subtraction, multiplication, and division, providing both a simplified fraction result and a decimal equivalent. This is essential for students, chefs follow recipes, and woodworkers making precise measurements.",
    howTo: [
      "Select the operation (Add, Subtract, Multiply, Divide).",
      "Enter the numerator and denominator for the first fraction.",
      "Enter the numerator and denominator for the second fraction.",
      "Click 'Calculate' to see the result and simplified form."
    ],
    formula: "a/b ± c/d = (ad ± bc) / bd",
    example: "1/2 + 1/4 = 3/4",
    tips: ["Always find a common denominator before adding or subtracting by hand."],
    faq: [{ q: "What is a common denominator?", a: "A shared multiple of the denominators of two or more fractions." }]
  },
  'percentage-calculator': {
    intro: "Our Percentage Calculator is a multi-purpose tool that helps you calculate percentages of values, find what percentage one number is of another, and determine percentage increases or decreases. It's an everyday essential for retail shopping, tipping, and data analysis.",
    howTo: [
      "Select the type of percentage calculation you need.",
      "Enter the required numbers.",
      "Observe the result shown instantly."
    ],
    formula: "(Part / Whole) × 100",
    example: "20% of 150 is 30.",
    tips: ["To find 10% quickly, just move the decimal point one place to the left."],
    faq: [{ q: "How do I calculate a 15% tip?", a: "Multiply the total by 0.15." }]
  },
  'quadratic-formula-solver': {
    intro: "The Quadratic Formula Solver finds the roots of a second-degree polynomial equation in the form ax² + bx + c = 0. It calculates the discriminant and provides both real and complex roots if applicable, making it a powerful tool for algebra students.",
    howTo: [
      "Enter the coefficients a, b, and c.",
      "Ensure 'a' is not zero.",
      "Click 'Solve' to find the roots."
    ],
    formula: "x = [-b ± sqrt(b² - 4ac)] / 2a",
    example: "For x² - 5x + 6 = 0, the roots are x=2 and x=3.",
    tips: ["If the discriminant (b² - 4ac) is negative, the roots are complex numbers."],
    faq: [{ q: "What is the discriminant?", a: "The part of the formula under the square root that determines the type of roots." }]
  },
  'mean-median-mode-calculator': {
    intro: "The Mean Median Mode Calculator analyzes a set of data to find its central tendencies. It calculates the average (mean), the middle value (median), and the most frequent value (mode), along with the range of the dataset.",
    howTo: [
      "Enter your numbers separated by commas or spaces.",
      "Review the mean, median, and mode results.",
      "Check the sorted list and frequency breakdown."
    ],
    formula: "Mean = Σx / n",
    example: "For 1, 2, 2, 3: Mean = 2, Median = 2, Mode = 2.",
    tips: ["The mean is sensitive to outliers, while the median is more robust."],
    faq: [{ q: "Can there be more than one mode?", a: "Yes, a dataset can be bimodal or multimodal." }]
  },
  'simplify-fractions-calculator': {
    intro: "The Simplify Fractions Calculator reduces any fraction to its simplest form by finding the Greatest Common Divisor (GCD) of the numerator and denominator. This makes numbers easier to read and work with in further calculations.",
    howTo: ["Enter the numerator (top number).", "Enter the denominator (bottom number).", "Click Calculate to see the simplified result."],
    formula: "Reduced(a/b) = (a/GCD) / (b/GCD)",
    example: "24/36 simplified is 2/3.",
    tips: ["If the last digits are both even, you can definitely simplify by at least 2."],
    faq: [{ q: "What is current simplest form?", a: "When the numerator and denominator have no common factors other than 1." }]
  },
  'comparing-fractions-calculator': {
    intro: "Our Comparing Fractions Calculator quickly determines which of two fractions is larger, or if they are mathematically equal. It uses cross-multiplication for a definitive, easy-to-understand result.",
    howTo: ["Enter the first fraction.", "Enter the second fraction.", "Click Compare to see the relationship symbol (<, >, =)."],
    formula: "a/b vs c/d => (a * d) vs (c * b)",
    example: "Is 2/3 greater than 3/4? No, 8 < 9, so 2/3 < 3/4.",
    tips: ["Cross-multiplication is often faster than finding a common denominator."],
    faq: [{ q: "Can decimals be compared here?", a: "This tool is optimized for pure fractions, but decimals can be written as fractions (e.g. 0.5 = 1/2)." }]
  },
  'complex-fraction-calculator': {
    intro: "The Complex Fractions Calculator solves fractions where the numerator, denominator, or both are themselves fractions. It simplifies these mathematical 'stacks' into a single, clean fraction result.",
    howTo: ["Enter the fraction in the top numerator section.", "Enter the fraction in the bottom denominator section.", "Observe the multiplication logic and final simplified result."],
    formula: "(a/b) / (c/d) = (a/b) * (d/c)",
    example: "(1/2) / (3/4) becomes (1/2) * (4/3) = 4/6 = 2/3.",
    tips: ["Remember the phrase 'Keep-Change-Flip' for dividing fractions."],
    faq: [{ q: "What is a reciprocal?", a: "It is the fraction turned upside down (e.g. the reciprocal of 3/4 is 4/3)." }]
  },
  'equivalent-fractions-finder': {
    intro: "Find an infinite sequence of equivalent fractions for any given pair of numbers. This tool helps visualize how fractions can look different but hold the exact same mathematical value.",
    howTo: ["Enter a numerator.", "Enter a denominator.", "Review the list of equivalent fractions generated automatically."],
    formula: "(a*k) / (b*k) for any k != 0",
    example: "1/2 = 2/4 = 3/6 = 4/8...",
    tips: ["Multiply or divide by the same number to keep a fraction equivalent."],
    faq: [{ q: "Is 0.5 equivalent to 1/2?", a: "Yes, they represent the same value, although one is a decimal and one is a fraction." }]
  },
  'greatest-common-factor-(gcf)': {
    intro: "The GCF Calculator finds the largest positive integer that divides each of the integers without a remainder. It is the core tool used for simplifying fractions to their lowest terms.",
    howTo: ["Enter two or more numbers.", "Click calculate to find the highest shared factor.", "Review the prime factorization if needed."],
    formula: "GCD(a, b)",
    example: "GCF of 12 and 18 is 6.",
    tips: ["If the GCF is 1, the numbers are 'relatively prime'."],
    faq: [{ q: "When do I use GCF?", a: "Mainly when you need to reduce a fraction or factor an algebraic expression." }]
  },
  'least-common-multiple-(lcm)': {
    intro: "Find the smallest positive integer that is divisible by both 'a' and 'b'. This tool is crucial for adding or subtracting fractions with different denominators.",
    howTo: ["Enter your two numbers.", "Click calculate to find the first shared multiple.", "Use this value as your least common denominator."],
    formula: "LCM(a, b) = (a*b) / GCD(a, b)",
    example: "LCM of 4 and 6 is 12.",
    tips: ["The LCM will never be smaller than the largest input number."],
    faq: [{ q: "How does LCM help with fractions?", a: "It provides the smallest common denominator, which keeps your calculations smaller and easier." }]
  },
  'ratio-to-fraction-converter': {
    intro: "Convert a parts-to-parts ratio into a part-to-whole fraction. This is helpful in statistics, finance, and everyday logic like mixing ingredients or understanding odds.",
    howTo: ["Enter the two parts of your ratio (e.g. 3 and 4).", "Review the fraction representing a part of the total sum (e.g. 3/7)."],
    formula: "Fraction = Part / (Sum of all Parts)",
    example: "Ratio 1:2 means the first item is 1/3 of the total.",
    tips: ["Always add the parts together to find the denominator for the fraction."],
    faq: [{ q: "Is a ratio a fraction?", a: "Not exactly. A ratio compares parts to parts, while a fraction compares parts to the whole." }]
  },
  'fraction-to-decimal-calculator': {
    intro: "Turn any fraction into its equivalent decimal value instantly. Supports mixed numbers and improper fractions, providing high-precision decimal results.",
    howTo: ["Enter the numerator.", "Enter the denominator.", "View the decimal result."],
    formula: "Decimal = Numerator / Denomimator",
    example: "3/4 = 0.75",
    tips: ["Some fractions result in repeating decimals, like 1/3 = 0.333..."],
    faq: [{ q: "How many decimals are shown?", a: "We provide high precision, usually up to 10 decimal places." }]
  },
  'decimal-to-fraction-calculator': {
    intro: "Convert any decimal number back into a simplified fraction. This tool is perfect for converting measurements or finding the exact fractional representation of a decimal.",
    howTo: ["Enter your decimal value.", "The tool identifies the place value and simplifies the resulting fraction."],
    formula: "Convert to power of 10 and use GCD to simplify.",
    example: "0.25 = 25/100 = 1/4",
    tips: ["Terminating decimals are always easier to convert than repeating ones."],
    faq: [{ q: "Does this work for 0.333?", a: "Yes, though for recurring decimals, the input needs enough precision to map correctly." }]
  },
  'fraction-to-ratio-calculator': {
    intro: "The Fraction to Ratio Calculator translates a part-to-whole fraction into a comparison between parts (a ratio). This is essential for converting theoretical probabilities into real-world odds.",
    howTo: ["Enter your fraction (numerator and denominator).", "Review the resulting parts-to-parts ratio."],
    formula: "Ratio = Numerator : (Denominator - Numerator)",
    example: "A fraction of 1/4 means a ratio of 1:3 (1 part vs 3 remaining parts).",
    tips: ["A fraction like 1/2 actually means a 1:1 ratio!"],
    faq: [{ q: "Why subtract the numerator?", a: "To find the remaining parts that make up the whole denominator." }]
  },
  'percentage-to-fraction-calculator': {
    intro: "Convert any percentage into a simplified fraction. This is especially useful for understanding probabilities and proportions in a more tangible mathematical form.",
    howTo: ["Enter the percentage value.", "Click convert to see the simplified fraction result."],
    formula: "Fraction = Percentage / 100",
    example: "75% = 75/100 = 3/4",
    tips: ["If the percentage has decimals, multiply both sides by 10/100/1000 first."],
    faq: [{ q: "Can I use percentages over 100?", a: "Yes, they will result in improper fractions (e.g. 150% = 3/2)." }]
  },
  'fraction-to-percentage-calculator': {
    intro: "Transform any fraction into its percentage equivalent. Perfect for calculating scores, interest rates, or statistical growth.",
    howTo: ["Enter the numerator and denominator.", "View the percentage result instantly."],
    formula: "Percentage = (Numerator / Denominator) * 100",
    example: "1/5 = 20%",
    tips: ["A fraction where the top is larger than the bottom will be over 100%."],
    faq: [{ q: "Is 1/3 exactly 33.3%?", a: "Precisely, it's 33.333...% recurring." }]
  },
  'rounding-fractions-calculator': {
    intro: "Round fractions to the nearest whole number, half, quarter, or eighth. This is a vital tool for construction, carpentry, and tailoring where precision is limited by physical tools.",
    howTo: ["Enter your fraction.", "Select the desired precision increment.", "Review the rounded result."],
    formula: "Round(Decimal * Base) / Base",
    example: "5/7 rounded to the nearest half is 1/2.",
    tips: ["In construction, rounding to the 'nearest eighth' is standard."],
    faq: [{ q: "Does it always round up?", a: "No, it follows standard rounding rules (0.5 and above goes up)." }]
  },
  'big-fraction-simplifier': {
    intro: "Handle extremely large numbers and simplify them to their most basic fractional form. Perfect for complex scientific or financial calculations.",
    howTo: ["Enter large numbers in the fields.", "The tool finds the GCF and reduces the fraction automatically."],
    formula: "Reduced(a/b) = (a/GCD) / (b/GCD)",
    example: "1000/5000 = 1/5",
    tips: ["Large numbers are easier to read when simplified."],
    faq: [{ q: "Is there a limit on size?", a: "We handle numbers up to the JavaScript integer limit." }]
  },
  'negative-fraction-calculator': {
    intro: "Work with negative fractions easily. This tool correctly applies signs during simplification and inversion.",
    howTo: ["Enter your negative or positive numbers.", "Select the operation to perform."],
    formula: "- (a/b) = (-a)/b",
    example: "-3 / 4 is a negative fraction.",
    tips: ["A negative divided by a negative becomes a positive."],
    faq: [{ q: "Where does the minus sign go?", a: "Conventionally it's placed in front of the numerator or the entire fraction." }]
  },
  'fraction-square-root-calculator': {
    intro: "Determine the square root of a fraction by rooting the numerator and denominator separately. Finds perfect roots or gives precision approximations.",
    howTo: ["Enter the fraction.", "Click Calculate to solve the root."],
    formula: "√(a/b) = √a / √b",
    example: "√(16/25) = 4/5",
    tips: ["If the root isn't a perfect square, we provide a decimal approximation."],
    faq: [{ q: "Can I root a negative fraction?", a: "In standard math, this results in an 'imaginary' number." }]
  },
  'reciprocal-calculator': {
    intro: "Instantly find the reciprocal of any fraction or whole number. The product of a number and its reciprocal is always 1.",
    howTo: ["Enter the numerator and denominator.", "The flipped fraction is shown as the result."],
    formula: "Reciprocal(a/b) = b/a",
    example: "Reciprocal of 2/3 is 3/2.",
    tips: ["The reciprocal of a whole number is 1 over that number."],
    faq: [{ q: "Does zero have a reciprocal?", a: "No, dividing by zero is undefined." }]
  },
  'fraction-long-division-calculator': {
    intro: "Perform long division on fractions to see the quotient and remainder, then convert the result to a mixed number.",
    howTo: ["Enter the dividend and divisor.", "Observe the step-by-step subtraction logic."],
    formula: "a ÷ b = Quotient + (Remainder/b)",
    example: "25 ÷ 4 = 6 with remainder 1 (6 1/4).",
    tips: ["This helps understand how improper fractions become mixed numbers."],
    faq: [{ q: "What is the dividend?", a: "It's the number being divided (the 'inside' number)." }]
  },
  'area-of-a-circle-calculator': {
    intro: "The Area of a Circle Calculator is a simple yet essential geometry tool that computes the space inside a circle. Given the radius or diameter, it uses the mathematical constant Pi (π) to provide an accurate area measurement.",
    howTo: ["Enter the radius of the circle.", "The tool will square the radius and multiply by Pi.", "View the result in square units."],
    formula: "A = πr²",
    example: "For a radius of 5, the area is π × 25 ≈ 78.54.",
    tips: ["Diamond is twice the radius; half it to get 'r' if needed."],
    faq: [{ q: "What is Pi?", a: "A constant approximately equal to 3.14159." }]
  },
  'force-calculator-(f=ma)': {
    intro: "Our Force Calculator applies Newton's Second Law of Motion to determine the force required to accelerate an object. This is a fundamental calculation in physics and engineering.",
    howTo: ["Enter the mass of the object (kg).", "Enter the target acceleration (m/s²).", "Observe the force calculated in Newtons (N)."],
    formula: "F = m × a",
    example: "A 10kg mass accelerated at 2m/s² requires 20N of force.",
    tips: ["Make sure units are in SI (kg and m/s²) for accurate Newton output."],
    faq: [{ q: "What is a Newton?", a: "The unit of force required to accelerate 1kg at 1m/s²." }]
  },
  'profit-margin-calculator': {
    intro: "The Profit Margin Calculator is a vital business tool that calculates the percentage of revenue that exceeds costs. It helps business owners understand the health of their operations and set appropriate pricing strategies.",
    howTo: ["Enter your Cost (COG).", "Enter your Revenue (Selling Price).", "The tool calculates the gross profit and the margin percentage."],
    formula: "Margin = [(Revenue - Cost) / Revenue] × 100",
    example: "Cost $70, Revenue $100 => 30% Margin.",
    tips: ["Don't confuse Margin with Markup; they use different denominators."],
    faq: [{ q: "What is a good margin?", a: "It varies by industry, but higher is generally better for sustainability." }]
  },
  'tip-calculator': {
    intro: "Quickly calculate the appropriate tip for your service based on the total bill and your desired percentage. It also helpfully splits the bill among multiple people.",
    howTo: ["Enter the total bill amount.", "Choose your tip percentage (15%, 18%, 20%).", "Enter the number of people splitting."],
    formula: "Tip = Bill × (Percentage / 100)",
    example: "$50 bill with 20% tip for 2 people = $5 tip each, $30 total each.",
    tips: ["Round up to the nearest dollar for easier payment."],
    faq: [{ q: "What is standard tipping?", a: "15-20% is common in many regions for good service." }]
  },
  'fuel-cost-calculator': {
    intro: "Estimate the cost of your road trip by calculating fuel consumption based on distance, vehicle efficiency (MPG), and gas price.",
    howTo: ["Enter the total trip distance.", "Enter your vehicle's MPG/Efficiency.", "Enter the current gas price per gallon."],
    formula: "Cost = (Distance / MPG) × Price",
    example: "300 mile trip at 30 MPG with $4 gas = $40.",
    tips: ["Highway driving is usually more efficient than city driving."],
    faq: [{ q: "How can I improve MPG?", a: "Maintain steady speeds and keep tires properly inflated." }]
  },
  'logarithm-calculator': {
    intro: "The Logarithm Calculator computes the power to which a base must be raised to produce a given number. It supports common log (base 10), natural log (base e), and custom bases.",
    howTo: ["Enter the base number.", "Enter the value (x).", "View the result 'y' where base^y = x."],
    formula: "log_b(x) = y",
    example: "log_10(100) = 2 because 10^2 = 100.",
    tips: ["Logs are the inverse of exponents."],
    faq: [{ q: "What is ln?", a: "The natural logarithm, which uses the mathematical constant 'e' as its base." }]
  },
  'simultaneous-equations-calculator': {
    intro: "The Simultaneous Equations Calculator solves a system of two linear equations with two variables (x and y). Using Cramer's Rule, it provides the point of intersection between two lines or determines if the system is inconsistent or dependent.",
    howTo: ["Enter the coefficients for the first equation (a1, b1, c1).", "Enter the coefficients for the second equation (a2, b2, c2).", "Click solve to find the values of x and y."],
    formula: "a1x + b1y = c1; a2x + b2y = c2",
    example: "For 2x + 3y = 13 and x - y = -1, the output is x=2, y=3.",
    tips: ["If the lines are parallel (D=0), there may be no solution."],
    faq: [{ q: "What is Cramer's Rule?", a: "It is a mathematical formula used to solve systems of linear equations using determinants." }]
  },
  'pythagorean-theorem-calculator': {
    intro: "Calculate the missing side of a right-angled triangle using the Pythagorean theorem. Simply provide any two sides to find the third.",
    howTo: ["Enter length of side A.", "Enter length of side B.", "The hypotenuse C will be calculated automatically."],
    formula: "a² + b² = c²",
    example: "For sides 3 and 4, the hypotenuse is 5 (9 + 16 = 25).",
    tips: ["The hypotenuse is always the longest side, opposite the right angle."],
    faq: [{ q: "Can I find side A if I have C and B?", a: "Yes, use a² = c² - b²." }]
  },
  'percentage-change-calculator': {
    intro: "Determine the percentage increase or decrease between two values. This is essential for tracking growth, price changes, or data trends over time.",
    howTo: ["Enter the original value.", "Enter the final value.", "Observe if it's an increase or decrease and by what percent."],
    formula: "[(Final - Original) / Original] × 100",
    example: "From 100 to 120 is a 20% increase.",
    tips: ["A negative result indicates a percentage decrease."],
    faq: [{ q: "Is change the same as difference?", a: "Change is relative to the starting point; difference is just the absolute gap." }]
  },
  'percentage-increase-calculator': {
    intro: "Calculate the new value after increasing an initial amount by a certain percentage. Perfect for tax additions, price markups, or interest growth.",
    howTo: ["Enter the initial amount.", "Enter the percentage to increase by.", "Review the final increased value."],
    formula: "Final = Initial × (1 + Percentage/100)",
    example: "$100 increased by 10% is $110.",
    tips: ["This is equivalent to multiplying by 1.XX (where XX is the percentage)."],
    faq: [{ q: "Is this the same as markup?", a: "Yes, in many retail contexts, a markup is a percentage increase." }]
  },
  'percentage-decrease-calculator': {
    intro: "Find the reduced value after applying a percentage decrease. Ideal for calculating sales discounts, waste reductions, or value depreciation.",
    howTo: ["Enter the initial amount.", "Enter the percentage to decrease by.", "See the discounted final value."],
    formula: "Final = Initial × (1 - Percentage/100)",
    example: "$50 with a 20% discount is $40.",
    tips: ["A 20% decrease means you are paying 80% of the original."],
    faq: [{ q: "How do I calculate a sale price?", a: "Enter the original price and the discount percentage here." }]
  },
  'percentage-difference-calculator': {
    intro: "Calculate the percentage difference between two positive values. This is typically used when comparing two values that represent the same type of quantity, such as the prices of two different products.",
    howTo: ["Enter the first value.", "Enter the second value.", "Review the percentage difference calculated relative to their average."],
    formula: "|V1 - V2| / ((V1 + V2) / 2) × 100",
    example: "The percentage difference between 25 and 30 is 18.18%.",
    tips: ["Percentage difference is different from percentage change; it doesn't have a specific starting point."],
    faq: [{ q: "When do I use difference vs change?", a: "Use difference when comparing two static values; use change when tracking one value over time." }]
  },
  'finding-the-whole-from-a-percentage': {
    intro: "Calculate the total (the whole) when you only know a part and what percentage that part represents. This is extremely useful for determining total budgets, population sizes, or original values before discounts.",
    howTo: ["Enter the part value.", "Enter the percentage it represents.", "Review the calculated total value."],
    formula: "Whole = Part / (Percentage / 100)",
    example: "If $20 is 25% of a total, the total is $80.",
    tips: ["This is also known as 'Reverse Percentage'."],
    faq: [{ q: "Can I use percentages over 100%?", a: "Yes, the whole will then be smaller than the part." }]
  },
  'percentage-error-calculator': {
    intro: "Calculate the percentage error to determine the precision of an measured value compared to a known actual value. This is a standard procedure in physics and chemistry labs to assess experimental accuracy.",
    howTo: ["Enter the observed or experimental value.", "Enter the actual or theoretical value.", "Review the percentage error result."],
    formula: "|Observed - Actual| / |Actual| × 100",
    example: "If you measure 9.5m/s² for gravity (actual is 9.8m/s²), the error is 3.06%.",
    tips: ["A lower percentage error indicates higher experimental accuracy."],
    faq: [{ q: "Can percentage error be negative?", a: "By convention, we take the absolute value so it is expressed as a positive magnitude." }]
  },
  'ratio-to-percentage-calculator': {
    intro: "Convert any ratio into its percentage equivalent. This tool helps you understand what portion of a whole a specific part represents in percentage terms.",
    howTo: ["Enter the first part of the ratio.", "Enter the second part of the ratio.", "View the percentage of the first part relative to the total."],
    formula: "Percentage = [Part A / (Part A + Part B)] × 100",
    example: "A ratio of 1:4 (1 part A, 4 parts B) means Part A is 20% of the total.",
    tips: ["Note that this treats the ratio as part-to-part and gives part-to-whole percentage."],
    faq: [{ q: "Is 1:1 a 50% ratio?", a: "Yes, because the first part is half of the total (1 out of 2)." }]
  },
  'decimal-to-percentage-calculator': {
    intro: "Quickly convert any decimal number into its percentage equivalent. This simple tool is useful for statistical reports and probability analysis.",
    howTo: ["Enter the decimal value.", "Observe the converted percentage result."],
    formula: "Percentage = Decimal × 100",
    example: "0.125 becomes 12.5%.",
    tips: ["Just move the decimal point two places to the right."],
    faq: [{ q: "Does it work for numbers greater than 1?", a: "Yes, e.g., 1.5 becomes 150%." }]
  },
  'matrix-multiplication-calculator': {
    intro: "The Matrix Multiplication Calculator performs the product of two matrices (2x2 or 3x3). Matrix multiplication is a fundamental operation in linear algebra, computer graphics, and engineering.",
    howTo: ["Select the matrix size (2x2 or 3x3).", "Enter values for Matrix A and Matrix B.", "Click calculate to find the resulting matrix."],
    formula: "C[i][j] = Σ A[i][k] * B[k][j]",
    example: "Multiplying two 2x2 identity matrices results in the same identity matrix.",
    tips: ["Remember: order matters! A × B is not necessarily the same as B × A."],
    faq: [{ q: "Can I multiply non-square matrices?", a: "Currently, this calculator supports 2x2 and 3x3 square matrices." }]
  },
  'matrix-determinant-calculator': {
    intro: "Quickly calculate the determinant of a 2x2 or 3x3 matrix. The determinant provides important info about the matrix, such as whether it's invertible.",
    howTo: ["Choose 2x2 or 3x3.", "Input the numeric values.", "Observe the calculated scalar determinant."],
    formula: "2x2: ad - bc",
    example: "For [[1,2],[3,4]], the determinant is (1*4)-(2*3) = -2.",
    tips: ["If the determinant is zero, the matrix is singular (non-invertible)."],
    faq: [{ q: "What does a negative determinant mean?", a: "It indicates that the transformation reverses the orientation of space." }]
  },
  'inverse-matrix-calculator': {
    intro: "Find the inverse of a square matrix. The inverse is the matrix that, when multiplied by the original, produces the identity matrix.",
    howTo: ["Enter the values for a 2x2 or 3x3 matrix.", "Check if the determinant is non-zero.", "Get the inverse matrix result."],
    formula: "A⁻¹ = (1/|A|) * adj(A)",
    example: "The inverse of [[1,0],[0,1]] is [[1,0],[0,1]].",
    tips: ["Matrices with a determinant of zero do not have an inverse."],
    faq: [{ q: "Why is the inverse useful?", a: "It's used to solve systems of linear equations and in various engineering algorithms." }]
  },
  'cubic-equation-solver': {
    intro: "Solve third-degree polynomial equations (ax³ + bx² + cx + d = 0). This calculator provides all roots, including real and complex solutions.",
    howTo: ["Input coefficients a, b, c, and d.", "Ensure 'a' is not zero.", "Review the roots X1, X2, and X3."],
    formula: "ax³ + bx² + cx + d = 0",
    example: "x³ - 6x² + 11x - 6 = 0 has roots 1, 2, and 3.",
    tips: ["Cubic equations always have at least one real root."],
    faq: [{ q: "What method is used?", a: "We use Cardano's method to find algebraic solutions." }]
  },
  'polynomial-factorization-calculator': {
    intro: "Factorize quadratic polynomials into simpler linear components. This tool helps in identifying the roots and simplifies algebraic expressions.",
    howTo: ["Enter coefficients for ax² + bx + c.", "Click calculate to see the factorized form."],
    formula: "ax² + bx + c = a(x - x1)(x - x2)",
    example: "x² - 5x + 6 factors into (x - 2)(x - 3).",
    tips: ["If the discriminant is negative, factorization over real numbers is not possible."],
    faq: [{ q: "Does it work for higher degrees?", a: "Currently, this specifically handles second-degree (quadratic) polynomials." }]
  },
  'completing-the-square-calculator': {
    intro: "Transform a quadratic equation into vertex form by completing the square. This is essential for finding the vertex of a parabola or solving equations.",
    howTo: ["Input coefficients a, b, and c.", "View the expression in a(x - h)² + k form."],
    formula: "a(x + b/2a)² + (c - b²/4a)",
    example: "x² + 4x + 1 becomes (x + 2)² - 3.",
    tips: ["This method is great for sketching parabolas manually."],
    faq: [{ q: "Can I use this for non-monic quadratics?", a: "Yes, the calculator handles cases where the first coefficient (a) is not 1." }]
  },
  'synthetic-division-calculator': {
    intro: "A shortcut method for polynomial division when dividing by a linear factor (x - k). It's faster than long division for finding roots.",
    howTo: ["List coefficient values separated by commas.", "Enter the value for 'k' (from x - k).", "Observe the quotient and remainder."],
    formula: "P(x) / (x - k)",
    example: "Dividing (x² - 4x + 4) by (x - 2) gives a quotient of (x - 2) and remainder 0.",
    tips: ["Remember to use 0 as a coefficient for missing powers of x."],
    faq: [{ q: "What if I divide by (x + k)?", a: "Use -k in the 'divisor' field." }]
  },
  'inequality-solver': {
    intro: "Solve linear inequalities to find the range of values that satisfy the expression.",
    howTo: ["Enter coefficients for ax + b.", "Select the inequality sign.", "Input the constant c."],
    formula: "ax + b [op] c",
    example: "2x + 4 > 10 solves to x > 3.",
    tips: ["Don't forget to flip the sign if you divide by a negative number!"],
    faq: [{ q: "Can it solve quadratic inequalities?", a: "This version is optimized for linear inequalities." }]
  },
  'absolute-value-equation-solver': {
    intro: "Solve equations involving absolute values (|ax + b| = c). This typically yields two separate solutions.",
    howTo: ["Input the values for a, b, and c.", "Click solve to find all valid values for x."],
    formula: "|ax + b| = c",
    example: "|x - 3| = 5 gives x = 8 or x = -2.",
    tips: ["The result 'c' must be non-negative for a solution to exist."],
    faq: [{ q: "Why are there usually two answers?", a: "Because both a positive and negative internal value result in the same absolute value." }]
  },
  'arithmetic-progression-calculator': {
    intro: "Calculate the n-th term and the sum of an arithmetic sequence (AP).",
    howTo: ["Enter the first term (a).", "Enter the common difference (d).", "Enter the term number (n)."],
    formula: "a_n = a + (n-1)d; S_n = (n/2)(2a + (n-1)d)",
    example: "For a=1, d=2, the 10th term is 19 and sum is 100.",
    tips: ["Arithmetic sequences grow linearly."],
    faq: [{ q: "Can d be negative?", a: "Yes, the sequence will then decrease over time." }]
  },
  'geometric-progression-calculator': {
    intro: "Solve for terms and sums in a geometric sequence (GP), including the sum to infinity for convergent series.",
    howTo: ["Enter the first term (a).", "Enter the common ratio (r).", "Enter the term number (n)."],
    formula: "a_n = a * r^(n-1)",
    example: "For a=1, r=2, the 5th term is 16.",
    tips: ["If |r| < 1, the sum to infinity exists."],
    faq: [{ q: "What is a convergent series?", a: "One where the sum approaches a specific finite value as n becomes infinite." }]
  },
  'power-and-exponent-calculator': {
    intro: "Compute the result of raising a base to a specific power. Supports negative and fractional exponents.",
    howTo: ["Enter the base number.", "Enter the exponent.", "View the calculated result."],
    formula: "x^y",
    example: "2^8 = 256.",
    tips: ["A power of 0.5 is equivalent to a square root."],
    faq: [{ q: "Can I use negative bases?", a: "Yes, but results for non-integer exponents may be complex numbers." }]
  },
  'radical-simplifier-calculator': {
    intro: "Simplify square roots and higher-order radicals into their simplest radical form.",
    howTo: ["Enter the radicand (number inside).", "Enter the index (2 for square root)."],
    formula: "ⁿ√x",
    example: "√72 simplifies to 6√2.",
    tips: ["Simplifying helps in making exact calculations without decimals."],
    faq: [{ q: "What is the 'index'?", a: "The number indicating the degree of the root (e.g., 3 for cube root)." }]
  },
  'binomial-expansion-calculator': {
    intro: "Expand binomial expressions of the form (x + y)^n using Pascal's triangle coefficients.",
    howTo: ["Enter the power 'n'.", "Click calculate to see the full polynomial expansion."],
    formula: "Σ (n choose k) * x^(n-k) * y^k",
    example: "(x + y)³ = x³ + 3x²y + 3xy² + y³.",
    tips: ["The sum of powers in each term always equals n."],
    faq: [{ q: "What is the maximum 'n'?", a: "This tool supports up to n=20 for readability." }]
  },
  'logarithmic-change-of-base-calculator': {
    intro: "Convert a logarithm from one base to another using the change of base formula.",
    howTo: ["Enter the initial log value.", "Verify the original base.", "Choose the target base."],
    formula: "log_a(x) = log_b(x) / log_b(a)",
    example: "log_2(100) converted to base 10 is ≈ 6.64.",
    tips: ["Most calculators only have buttons for base 10 and base e (ln)."],
    faq: [{ q: "Is ln the same as log base e?", a: "Yes, ln(x) is exactly log_e(x)." }]
  },
  'sequence-and-series-calculator': {
    intro: "Analyze and calculate terms and sums for both arithmetic and geometric sequences and series. This versatile tool helps with pattern identification and sum-to-n calculations.",
    howTo: ["Select either 'Arithmetic' or 'Geometric' mode.", "Enter the first term (a) and the common difference/ratio.", "Input the number of terms 'n'.", "Review the n-th term and the partial sum of the series."],
    formula: "AP: a + (n-1)d; GP: a * r^(n-1)",
    example: "The sum of the first 10 terms of an AP with a=1, d=1 is 55.",
    tips: ["A 'series' refers to the sum of the terms in a 'sequence'."],
    faq: [{ q: "What is the difference between a sequence and a series?", a: "A sequence is a list of numbers; a series is the sum of those numbers." }]
  },
  'sale-discount-calculator': {
    intro: "Find out exactly how much you'll save during a sale. This calculator handles the original price, the discount percentage, and optional sales tax to give you the final out-of-pocket cost.",
    howTo: ["Enter the original sticker price.", "Enter the discount percentage (e.g., 20).", "Enter the sales tax if applicable.", "Review your total savings and the final price."],
    formula: "Final = (Price - Discount) + Tax",
    example: "A $100 item with 20% off and 5% tax costs $84.",
    tips: ["Knowing the final price before you get to the register helps with budgeting."],
    faq: [{ q: "Is tax calculated before or after discount?", a: "Standard practice is to calculate tax on the discounted price." }]
  },
  'standard-deviation-calculator': {
    intro: "The Standard Deviation Calculator measures how spread out numbers are in a data set. A lower standard deviation indicates that the data points tend to be close to the mean, while a high standard deviation indicates that the data points are spread out over a wider range of values.",
    howTo: ["Enter your data set (numbers separated by commas or spaces).", "Select whether the data represents a Sample or a full Population.", "Click calculate to see the mean, variance, and standard deviation."],
    formula: "σ = sqrt[ Σ(x - μ)² / N ]",
    example: "For data 10, 20, 30: Mean is 20, Variance is 66.67, Standard Deviation is 8.16.",
    tips: ["Use sample standard deviation (n-1) if you are estimating parameters of a larger population from a subset."],
    faq: [{ q: "What is the difference between sample and population?", a: "Sample uses n-1 in the denominator (Bessel's correction) to avoid bias; Population uses n." }]
  },
  'variance-calculator': {
    intro: "Calculate the variance of a dataset to understand its dispersion. Variance is the squared average of the distance each point is from the mean, providing a robust measure of volatility or variety in data.",
    howTo: ["Input your list of numbers.", "Choose between Sample and Population variance.", "Review the squared deviation and final variance result."],
    formula: "s² = Σ(x - x̄)² / (n - 1)",
    example: "Variance of 2, 4, 6 is 4 (for sample).",
    tips: ["Variance is always expressed in squared units of the original data."],
    faq: [{ q: "Why square the differences?", a: "Squaring prevents negative differences from canceling out positive ones, ensuring all variations contribute to the total sum." }]
  },
  'probability-calculator': {
    intro: "The Probability Calculator determines the likelihood of an event occurring based on the number of favorable outcomes versus total possible outcomes. It supports basic single-event probability as well as odds calculations.",
    howTo: ["Enter the number of favorable outcomes.", "Enter the total number of possible outcomes.", "Click calculate to see the percentage and decimal probability."],
    formula: "P(A) = n(A) / n(S)",
    example: "The probability of rolling a 1 on a 6-sided die is 1/6 ≈ 16.67%.",
    tips: ["Probability is always a value between 0 and 1 (or 0% and 100%)."],
    faq: [{ q: "What is the difference between probability and odds?", a: "Probability is favorable/total; Odds is favorable/unfavorable (fav:total-fav)." }]
  },
  'permutation-and-combination': {
    intro: "This tool calculates the number of ways items can be selected from a set. Use permutations when the order of selection matters, and combinations when it does not.",
    howTo: ["Enter the total number of items (n).", "Enter the number of items to choose (r).", "Select 'Permutation' or 'Combination' mode.", "Review the total possible arrangements."],
    formula: "nCr = n! / [r!(n-r)!]; nPr = n! / (n-r)!",
    example: "Choosing 3 items from 10: 120 ways (Combination) or 720 ways (Permutation).",
    tips: ["Permutations are for 'ordered' arrangements; Combinations are for 'groups'."],
    faq: [{ q: "What does '!' mean?", a: "It's a factorial. 5! = 5 * 4 * 3 * 2 * 1 = 120." }]
  },
  'normal-distribution-calculator': {
    intro: "The Normal Distribution Calculator (Gaussian Distribution) computes the probability of a value falling within a certain range under a bell curve defined by a mean and standard deviation.",
    howTo: ["Enter the mean (μ) and standard deviation (σ).", "Enter a specific value (X).", "Observe the Z-score and the probability of being less than or greater than X."],
    formula: "f(x) = [1 / (σ√2π)] * e^[-(x-μ)² / 2σ²]",
    example: "With mean 100 and std dev 15, the probability of scoring below 115 is ≈ 84.13%.",
    tips: ["The 'Empirical Rule' states that 68% of data falls within 1 standard deviation."],
    faq: [{ q: "What is a standard normal distribution?", a: "A normal distribution with a mean of 0 and a standard deviation of 1." }]
  },
  'z-score-calculator': {
    intro: "Calculate a Z-score to determine how many standard deviations a specific value is from the mean. This allows you to compare data points from different normal distributions.",
    howTo: ["Input the raw score (x), the population mean (μ), and the standard deviation (σ).", "View the Z-score result instantly."],
    formula: "z = (x - μ) / σ",
    example: "A score of 120 with mean 100 and std dev 10 has a Z-score of 2.0.",
    tips: ["A positive Z-score is above the mean; a negative one is below."],
    faq: [{ q: "What does a Z-score of 1.0 mean?", a: "It means the value is exactly one standard deviation higher than the average." }]
  },
  'correlation-coefficient-calculator': {
    intro: "The Correlation Coefficient Calculator (Pearson's r) measures the strength and direction of the linear relationship between two variables. It helps identify if and how two data sets move together.",
    howTo: ["Enter your X data set.", "Enter your Y data set (must be same length).", "Observe the 'r' value between -1 and 1."],
    formula: "r = [Σ(x-x̄)(y-ȳ)] / [sqrt(Σ(x-x̄)² * Σ(y-ȳ)²)]",
    example: "Data X: 1, 2, 3; Data Y: 2, 4, 6. Correlation is 1.0 (perfect positive).",
    tips: ["Correlation does not equal causation!"],
    faq: [{ q: "What is a negative correlation?", a: "It means as one variable increases, the other tends to decrease (e.g., car value vs age)." }]
  },
  'binomial-distribution-calculator': {
    intro: "Calculate the probability of a specific number of successes in a fixed number of independent trials. Perfect for quality control, sports analytics, and simple 'true/false' experiments.",
    howTo: ["Enter the number of trials (n).", "Enter the probability of success (p).", "Enter the number of successes (k)."],
    formula: "P(X=k) = (nCk) * p^k * (1-p)^(n-k)",
    example: "Flipping a coin 10 times: Prob of exactly 5 heads is ≈ 24.61%.",
    tips: ["Trials must be independent and the probability of success must remain constant."],
    faq: [{ q: "Is binomial for continuous data?", a: "No, it is for discrete data (distinct counts of successes)." }]
  },
  'chi-square-calculator': {
    intro: "Perform a Chi-Square Goodness of Fit test to determine if observed data matches expected distributions.",
    howTo: ["Enter observed counts.", "Enter expected counts.", "Calculate the χ² statistic."],
    formula: "χ² = Σ [ (O - E)² / E ]",
    example: "Comparing dice roll outcomes to a uniform distribution.",
    tips: ["All expected frequencies should usually be at least 5 for the test to be valid."],
    faq: [{ q: "What is degrees of freedom here?", a: "It is (number of categories - 1)." }]
  },
  't-test-calculator': {
    intro: "Standard 1-Sample T-Test to determine if a sample mean significantly differs from a hypothesized population mean.",
    howTo: ["Input sample data.", "Enter the null hypothesis mean.", "Review the T-statistic."],
    formula: "t = (x̄ - μ₀) / (s / √n)",
    example: "Testing if a batch of lightbulbs meets a 1000-hour claim.",
    tips: ["The T-test assumes the population is approximately normally distributed."],
    faq: [{ q: "When do I use T instead of Z?", a: "Use T when the population standard deviation is unknown and the sample size is small." }]
  },
  'outlier-calculator': {
    intro: "Identify statistical outliers in your dataset using the trusted Tukey's Fences method based on the Interquartile Range.",
    howTo: ["Enter your numerical data.", "The tool identifies values outside (Q1 - 1.5*IQR) and (Q3 + 1.5*IQR)."],
    formula: "Outlier < Q1 - 1.5*IQR OR Outlier > Q3 + 1.5*IQR",
    example: "In {1, 2, 3, 4, 100}, 100 is identified as an outlier.",
    tips: ["Outliers can significantly skew the mean, but have less impact on the median."],
    faq: [{ q: "Should I always delete outliers?", a: "No, only if they are errors. Real outliers may contain the most important information." }]
  },
  'quartile-calculator': {
    intro: "Split your data into four equal parts to understand distribution spread and identify the 25th, 50th, and 75th percentiles.",
    howTo: ["Enter your dataset.", "Review Q1, Median (Q2), and Q3."],
    formula: "Pos = (n-1) * percentile",
    example: "Quartiles for 1-10 help visualize how values are clustered.",
    tips: ["Quartiles are essential for creating box plots."],
    faq: [{ q: "Is Q2 always the median?", a: "Yes, by definition." }]
  },
  'interquartile-range-iqr': {
    intro: "The IQR measures the range of the middle 50% of your data, providing a measure of variability that is resistant to outliers.",
    howTo: ["Enter data.", "Subtract Q1 from Q3."],
    formula: "IQR = Q3 - Q1",
    example: "If Q3 is 10 and Q1 is 5, IQR is 5.",
    tips: ["A smaller IQR means the middle 50% of your data is very similar."],
    faq: [{ q: "Is IQR better than Range?", a: "Often yes, because it ignores extreme outliers at both ends." }]
  },
  'box-plot-calculator': {
    intro: "Calculate the five-number summary needed to construct a box-and-whisker plot: Min, Q1, Median, Q3, and Max.",
    howTo: ["Enter your dataset.", "Review the summary statistics."],
    formula: "Five-number summary",
    example: "Summarizing test scores for an entire class.",
    tips: ["Box plots are great for comparing distributions between groups."],
    faq: [{ q: "What do the whiskers represent?", a: "Usually the range of the data, excluding outliers." }]
  },
  'confidence-interval-calculator': {
    intro: "Estimate the range in which the true population mean likely lies based on your sample data and chosen confidence level (90%, 95%, or 99%).",
    howTo: ["Enter sample data.", "Select confidence level.", "Calculate lower and upper bounds."],
    formula: "x̄ ± z*(s/√n)",
    example: "We are 95% confident the average height is between 170cm and 175cm.",
    tips: ["Higher confidence levels result in wider (less precise) intervals."],
    faq: [{ q: "What does 95% confidence mean?", a: "If we repeated the sampling, 95% of the calculated intervals would contain the true mean." }]
  },
  'bayes-theorem-calculator': {
    intro: "Update the probability of a hypothesis as more evidence or information becomes available using the fundamental law of conditional probability.",
    howTo: ["Enter P(A) (Prior).", "Enter P(B|A) (Likelihood).", "Enter P(B|~A) (False positive rate)."],
    formula: "P(A|B) = [P(B|A) * P(A)] / P(B)",
    example: "Medical testing: finding the true probability of disease given a positive test.",
    tips: ["Always account for the 'base rate' or prior probability."],
    faq: [{ q: "What is P(A|B)?", a: "The probability of A given that B has occurred (Posterior)." }]
  },
  'expected-value-calculator': {
    intro: "Calculate the long-term average outcome of a random variable across many trials based on defined outcomes and their probabilities.",
    howTo: ["List all possible outcomes.", "Assign a probability to each.", "The sum of outcomes * probabilities is your expected value."],
    formula: "E(X) = Σ x * P(x)",
    example: "Calculating the average return of a lottery ticket or investment.",
    tips: ["The sum of all probabilities must equal 1."],
    faq: [{ q: "Will I ever actually get the expected value?", a: "Not necessarily in one trial; it's the average over many repetitions." }]
  },
  'circumference-of-a-circle': {
    intro: "Find the distance around the edge of a circle. Useful for measuring wheels, pipes, and boundaries.",
    howTo: ["Enter the radius.", "Get the circumference instantly."],
    formula: "C = 2πr",
    example: "Circumference for radius 5 is ≈ 31.42.",
    tips: ["You can also calculate it as π * diameter."],
    faq: [{ q: "Is circumference the same as perimeter?", a: "Yes, specifically for curved shapes like circles and ellipses." }]
  },
  'area-of-a-triangle': {
    intro: "Find the area of any triangle using the base and vertical height.",
    howTo: ["Enter the length of the base.", "Enter the vertical height.", "Review the calculated area."],
    formula: "A = ½ * base * height",
    example: "Base 10, Height 5 Result: 25.",
    tips: ["Make sure the height is perpendicular to the base."],
    faq: [{ q: "Does this work for all triangles?", a: "Yes, as long as you have the vertical height, not the slant side length." }]
  },
  'volume-of-a-cylinder': {
    intro: "Calculate the capacity or 3D space occupied by a cylindrical object like a tank, pipe, or soda can.",
    howTo: ["Enter the radius of the circular base.", "Enter the height of the cylinder.", "Get the volume in cubic units."],
    formula: "V = πr²h",
    example: "Radius 3, Height 10 Result: ≈ 282.74.",
    tips: ["Radius² * Height * Pi gives the total internal volume."],
    faq: [{ q: "What units are the results in?", a: "Cubic units (e.g., cubic inches, cm³) of the same unit you entered." }]
  },
  'volume-of-a-cone': {
    intro: "Measure the volume of a right circular cone. A cone has exactly one-third the volume of a cylinder with the same radius and height.",
    howTo: ["Enter radius.", "Enter height.", "Calculate volume."],
    formula: "V = ⅓πr²h",
    example: "Radius 3, Height 10 Result: ≈ 94.25.",
    tips: ["Cones are used in construction, food (ice cream), and fluid dynamics."],
    faq: [{ q: "How does it compare to a cylinder?", a: "If radius and height are equal, the cone is exactly 1/3 the cylinder's volume." }]
  },
  'volume-of-a-sphere': {
    intro: "Find the volume of a perfectly round ball or globe.",
    howTo: ["Enter the radius.", "Calculate total volume."],
    formula: "V = ⁴⁄₃πr³",
    example: "Radius 10 result: ≈ 4188.79.",
    tips: ["Volume grows very fast with radius due to the cubed term (r³)."],
    faq: [{ q: "What is the difference between radius and diameter?", a: "Radius is from center to edge; Diameter is edge to edge through center (2 * Radius)." }]
  },
  'surface-area-of-a-sphere': {
    intro: "Calculate the total exterior surface area of a sphere. Useful for painting globes, manufacturing balls, or calculating planetary areas.",
    howTo: ["Enter the radius.", "Calculate the surface area."],
    formula: "A = 4πr²",
    example: "Radius 5 result: ≈ 314.16.",
    tips: ["The surface area is exactly 4 times the area of its cross-section circle."],
    faq: [{ q: "Is this for solid or hollow spheres?", a: "It measures the area of the outer shell, regardless of whether it's solid or hollow." }]
  },
  'area-of-a-rectangle': {
    intro: "Find the area of a rectangle or square by multiplying length and width.",
    howTo: ["Enter the length.", "Enter the width.", "Review the calculated area."],
    formula: "A = length * width",
    example: "Length 10, Width 5 result: 50.",
    tips: ["If the shape is a square, length and width are the same."],
    faq: [{ q: "What units are used?", a: "The unit of area will be the square of whatever unit you used for length/width." }]
  },
  'perimeter-of-a-rectangle': {
    intro: "Calculate the total distance around the boundary of a rectangle.",
    howTo: ["Enter length and width.", "The tool sums all four sides."],
    formula: "P = 2 * (length + width)",
    example: "Length 10, Width 5 result: 30.",
    tips: ["Useful for fencing, framing, or trim work."],
    faq: [{ q: "Can I use this for squares?", a: "Yes, just enter the same value for both fields." }]
  },
  'area-of-a-trapezoid': {
    intro: "Calculate the area of a trapezoid (or trapezium) using its height and the lengths of its top and bottom parallel sides.",
    howTo: ["Enter the height.", "Enter the lengths of Base 1 and Base 2.", "Calculate area."],
    formula: "A = ½(a + b)h",
    example: "Height 5, Bases 10 and 6 result: 40.",
    tips: ["The height must be the perpendicular distance between the bases."],
    faq: [{ q: "Do the side lengths matter?", a: "No, as long as you have the height and the two parallel bases." }]
  },
  'area-of-a-parallelogram': {
    intro: "Find the surface area of a parallelogram. It's essentially a rectangle that has been tilted.",
    howTo: ["Enter base length.", "Enter perpendicular height.", "Review area."],
    formula: "A = base * height",
    example: "Base 12, Height 7 result: 84.",
    tips: ["Height is the vertical distance, not the slant length."],
    faq: [{ q: "Is this the same for a rhombus?", a: "Yes, though rhombuses also have a specific formula using diagonals." }]
  },
  'area-of-a-rhombus': {
    intro: "Calculate the area of a rhombus using the lengths of its diagonals.",
    howTo: ["Enter the lengths of both diagonals.", "The area is half the product of the diagonals."],
    formula: "A = (d1 * d2) / 2",
    example: "Diagonals 10 and 8 result: 40.",
    tips: ["A rhombus is a quadrilateral with four equal-length sides."],
    faq: [{ q: "Can I use base and height instead?", a: "Yes, the parallelogram formula (bh) also works for a rhombus." }]
  },
  'interior-angle-calculator': {
    intro: "Find the measure of each interior angle in a regular polygon with 'n' sides.",
    howTo: ["Enter the number of sides (n).", "Calculate the angle."],
    formula: "Angle = (n - 2) * 180 / n",
    example: "A regular hexagon (6 sides) has interior angles of 120°.",
    tips: ["n must be 3 or greater."],
    faq: [{ q: "What about the sum of angles?", a: "The total sum is simply (n-2) * 180." }]
  },
  'polygon-diagonal-calculator': {
    intro: "Determine how many unique diagonals can be drawn inside a polygon with 'n' sides.",
    howTo: ["Enter the number of sides.", "Get the total count of diagonals."],
    formula: "Diagonals = n(n - 3) / 2",
    example: "A pentagon has 5 diagonals.",
    tips: ["Triangles have 0 diagonals."],
    faq: [{ q: "Does this work for irregular polygons?", a: "Yes, as long as it's convex." }]
  },
  'distance-formula-calculator': {
    intro: "Calculate the straight-line distance between two points on a 2D coordinate plane.",
    howTo: ["Enter x and y for Point 1.", "Enter x and y for Point 2.", "Instantly get the Euclidean distance."],
    formula: "d = √((x₂ - x₁)² + (y₂ - y₁)²)",
    example: "Distance between (0,0) and (3,4) is 5.",
    tips: ["This is essentially the Pythagorean theorem applied to coordinates."],
    faq: [{ q: "Can this do 3D?", a: "This version is for 2D. 3D requires an additional (z₂ - z₁)² term." }]
  },
  'midpoint-formula-calculator': {
    intro: "Find the exact center point between two coordinates on a 2D plane.",
    howTo: ["Input x and y for both points.", "The tool averages the x and y values."],
    formula: "M = ((x₁+x₂)/2, (y₁+y₂)/2)",
    example: "Midpoint between (2,4) and (4,10) is (3,7).",
    tips: ["The midpoint is equidistant from both endpoints."],
    faq: [{ q: "Can a midpoint be outside the segment?", a: "No, by definition it is always exactly in the center of the line segment." }]
  },
  'slope-of-a-line-calculator': {
    intro: "Calculate the steepness or 'rise over run' of a line passing through two points.",
    howTo: ["Input the coordinates of two points.", "View the slope (m) value."],
    formula: "m = (y₂ - y₁) / (x₂ - x₁)",
    example: "Slope between (1,1) and (3,5) is (5-1)/(3-1) = 2.",
    tips: ["A vertical line has an undefined slope; a horizontal line has a slope of zero."],
    faq: [{ q: "What does a negative slope mean?", a: "It means the line goes down as it moves from left to right." }]
  },
  'ellipse-area-calculator': {
    intro: "Find the total area covered by an ellipse (an oval shape).",
    howTo: ["Enter the length of the semi-major axis (a).", "Enter the semi-minor axis (b)."],
    formula: "A = π * a * b",
    example: "Axes 10 and 5 result in area ≈ 157.08.",
    tips: ["If a and b are equal, it's just a circle!"],
    faq: [{ q: "Where are the foci?", a: "Foci are two points inside the ellipse that define its shape, but area only depends on the main axes." }]
  },
  'sector-area-calculator': {
    intro: "Measure the area of a 'pie slice' from a circle.",
    howTo: ["Enter the radius.", "Enter the central angle in degrees."],
    formula: "A = (θ/360) * πr²",
    example: "90° sector of radius 10 has area ≈ 78.54.",
    tips: ["A 90° sector is exactly one-quarter of the circle's area."],
    faq: [{ q: "Can I use radians?", a: "This tool assumes degrees. For radians, the formula is ½r²θ." }]
  },
  'arc-length-calculator': {
    intro: "Find the length of a portion of a circle's circumference.",
    howTo: ["Enter radius.", "Enter the central angle."],
    formula: "L = (θ/360) * 2πr",
    example: "180° arc (semicircle) of radius 5 has length ≈ 15.71.",
    tips: ["This is essentially the perimeter of the curved part of the slice."],
    faq: [{ q: "Does this include the radius lines?", a: "No, this is purely the curved part of the circle's edge." }]
  },
  '3d-distance-calculator': {
    intro: "Determine the distance between two points in 3D space (x, y, z).",
    howTo: ["Input three coordinates for both points.", "Calculate the Euclidean distance."],
    formula: "d = √((x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²)",
    example: "Distance between (0,0,0) and (1,2,2) is 3.",
    tips: ["Used in spatial engineering, 3D modeling, and physics."],
    faq: [{ q: "Is this the shortest path?", a: "Yes, it is the straight-line displacement in 3-dimensional space." }]
  },
  'volume-of-a-cube': {
    intro: "Calculate the total volume of a cube where all sides are equal length.",
    howTo: ["Enter the side length (s).", "The tool cubes the value."],
    formula: "V = s³",
    example: "Side of 4 results in volume of 64.",
    tips: ["Surface area of a cube is 6s²."],
    faq: [{ q: "Is a cube a prism?", a: "Yes, it is a regular square prism." }]
  },
  'circle-equation-solver': {
    intro: "Generate the standard form equation of a circle given its center point and radius.",
    howTo: ["Enter the center (h, k).", "Enter the radius (r)."],
    formula: "(x - h)² + (y - k)² = r²",
    example: "Center (2,3) and radius 5 gives (x-2)² + (y-3)² = 25.",
    tips: ["The center point is where the two primary axes cross."],
    faq: [{ q: "What is general form?", a: "General form is x² + y² + Ax + By + C = 0, which can be reached by expanding the standard form." }]
  },
  'surface-area-of-a-cube': {
    intro: "Calculate the total area covered by all six square faces of a cube.",
    howTo: ["Enter the length of one side (s).", "The tool squares the side and multiplies by 6."],
    formula: "SA = 6s²",
    example: "A cube with side 3 has surface area 6 * 3² = 54.",
    tips: ["Volume is s³, surface area is 6s²."],
    faq: [{ q: "Does this work for a rectangular prism?", a: "No, a rectangular prism with different side lengths uses 2(lw + lh + wh)." }]
  },
  'volume-of-a-rectangular-prism': {
    intro: "Find the total three-dimensional space inside a rectangular box (prism).",
    howTo: ["Input the length, width, and height.", "The tool multiplies all three together."],
    formula: "V = l * w * h",
    example: "A box 10x5x2 has volume 100.",
    tips: ["This is also known as the volume of a 'cuboid'."],
    faq: [{ q: "Does order of L, W, H matter?", a: "No, multiplication is commutative; the result remains the same." }]
  },
  'surface-area-of-a-rectangular-prism': {
    intro: "Calculate the total exterior area of all six faces of a rectangular box.",
    howTo: ["Input length, width, and height.", "The tool calculates 2(lw + lh + wh)."],
    formula: "SA = 2(lw + lh + wh)",
    example: "A 2x3x4 box has surface area 2(6 + 8 + 12) = 52.",
    tips: ["Think of this as the amount of wrapping paper needed to cover the box."],
    faq: [{ q: "Can this do a cube?", a: "Yes, if l=w=h, it simplifies to 6s²." }]
  },
  'volume-of-a-pyramid': {
    intro: "Calculate the volume of a pyramid with a rectangular base.",
    howTo: ["Enter the length and width of the base.", "Enter the vertical height.", "The tool calculates (l * w * h) / 3."],
    formula: "V = ⅓ * BaseArea * h",
    example: "Base 6x4 and height 9 results in volume (24 * 9) / 3 = 72.",
    tips: ["The volume is exactly one-third of a prism with the same base and height."],
    faq: [{ q: "What about a triangular base?", a: "For a triangular pyramid, you need the area of that triangle as the base area." }]
  },
  'surface-area-of-a-cone': {
    intro: "Find the total surface area of a cone, including the circular base and the slanted side.",
    howTo: ["Enter the radius.", "Enter the vertical height.", "The tool calculates πr(r + l) where l is slant height."],
    formula: "SA = πr(r + √(h² + r²))",
    example: "Radius 3 and height 4 (slant 5) gives area π*3(3+5) = 24π ≈ 75.4.",
    tips: ["Slant height (l) is the distance from the tip to the edge of the base."],
    faq: [{ q: "Does this include the bottom?", a: "Yes, it includes both the lateral area and the circular base area." }]
  },
  'trigonometry-calculator': {
    intro: "Calculate fundamental trigonometric ratios (Sine, Cosine, Tangent) for any angle.",
    howTo: ["Enter the angle.", "Choose Degrees or Radians.", "View all six trig ratios instantly."],
    formula: "SOH CAH TOA",
    example: "Sin(30°) = 0.5. Tan(45°) = 1.",
    tips: ["Cosecant, Secant, and Cotangent are the reciprocals of Sin, Cos, and Tan."],
    faq: [{ q: "What is radians?", a: "A unit of angular measure based on the radius of a circle; π radians = 180°." }]
  },
  'inverse-trig-calculator': {
    intro: "Find the angle associated with a specific trigonometric value (Arcsine, Arccosine, Arctangent).",
    howTo: ["Enter a value between -1 and 1.", "Select output unit (Degrees/Radians)."],
    formula: "θ = arcsin(x), arccos(x), arctan(x)",
    example: "Inverse sin of 0.5 is 30°.",
    tips: ["Inverse sine and cosine only work for values between -1 and 1."],
    faq: [{ q: "Why is tan inverse unlimited?", a: "The range of tangent is all real numbers, so any input is valid for arctan." }]
  },
  'law-of-sines-calculator': {
    intro: "Solve for missing sides and angles in non-right triangles using the Law of Sines.",
    howTo: ["Enter three known values (at least one side).", "The tool calculates the fourth value."],
    formula: "a/sinA = b/sinB",
    example: "In a triangle where a=10, A=30°, B=45°, then b ≈ 14.14.",
    tips: ["Use this when you have an 'Angle-Angle-Side' or 'Angle-Side-Angle' setup."],
    faq: [{ q: "What about SSA?", a: "The side-side-angle case can result in two possible triangles (ambiguous case)." }]
  },
  'law-of-cosines-calculator': {
    intro: "Calculate missing sides or angles in any triangle using the Law of Cosines.",
    howTo: ["Enter two sides and the included angle to find the third side.", "OR enter all three sides to find an angle."],
    formula: "c² = a² + b² - 2ab cos(C)",
    example: "Sides 5 and 7 with angle 60°: c² = 25 + 49 - 2(5)(7)(0.5) = 39. c ≈ 6.24.",
    tips: ["This is a generalized version of the Pythagorean Theorem for non-right triangles."],
    faq: [{ q: "When do I use this vs Law of Sines?", a: "Use Cosines for SAS (Side-Angle-Side) or SSS (Side-Side-Side)." }]
  },
  'degrees-to-radians': {
    intro: "Convert angular measurements from degrees to radians or vice versa.",
    howTo: ["Enter the value in degrees.", "The result in radians appears instantly."],
    formula: "Radians = Degrees × (π / 180)",
    example: "180 degrees = π radians.",
    tips: ["1 radian is approximately 57.3 degrees."],
    faq: [{ q: "Why use radians?", a: "Radians are the standard unit for calculus and trigonometric functions in mathematics." }]
  },
  'radians-to-degrees': {
    intro: "Convert angular measurements from radians to degrees or vice versa.",
    howTo: ["Enter the value in radians.", "The result in degrees appears instantly."],
    formula: "Degrees = Radians × (180 / π)",
    example: "π/2 radians = 90 degrees.",
    tips: ["Pi (π) radians is half a circle."],
    faq: [{ q: "What is 1 radian in degrees?", a: "Approximately 57.2958 degrees." }]
  },
  'spherical-coordinates-converter': {
    intro: "Convert coordinates between Cartesian (x,y,z) and Spherical (r,θ,φ) systems.",
    howTo: ["Enter Cartesian coordinates to get Spherical.", "OR enter Spherical coordinates to get Cartesian."],
    formula: "r = √(x² + y² + z²), θ = atan2(y,x), φ = acos(z/r)",
    example: "(1,1,1) in Cartesian is roughly (1.732, 45°, 54.7°) in Spherical.",
    tips: ["Used extensively in physics and engineering for problems with spherical symmetry."],
    faq: [{ q: "What are θ and φ?", a: "θ is the azimuthal angle in the x-y plane; φ is the polar angle from the z-axis." }]
  },
  'cylindrical-coordinates-converter': {
    intro: "Convert coordinates between Cartesian (x,y,z) and Cylindrical (ρ,θ,z) systems.",
    howTo: ["Enter Cartesian coordinates to get Cylindrical.", "OR enter Cylindrical coordinates to get Cartesian."],
    formula: "ρ = √(x² + y²), θ = atan2(y,x), z = z",
    example: "(3,4,5) Cartesian gives (5, 53.1°, 5) Cylindrical.",
    tips: ["Cylindrical coordinates are useful for systems with axial symmetry."],
    faq: [{ q: "How is it different from Polar?", a: "Cylindrical is Polar coordinates with an added z-dimension for height." }]
  },
  'congruent-triangles-solver': {
    intro: "Verify if two triangles are congruent based on SSS, SAS, or ASA theorems.",
    howTo: ["Select the criteria (e.g., SSS).", "Enter sides/angles for both triangles.", "The tool verifies matching properties."],
    formula: "SSS, SAS, ASA, AAS, HL",
    example: "Two triangles with sides 3, 4, 5 are congruent by SSS.",
    tips: ["Congruent means the triangles are exactly the same size and shape."],
    faq: [{ q: "What is HL?", a: "Hypotenuse-Leg theorem, specifically for right-angled triangles." }]
  },
  'similar-triangles-calculator': {
    intro: "Determine if two triangles are similar and calculate the scale factor.",
    howTo: ["Enter sides of triangle A.", "Enter sides of triangle B.", "The tool checks if sides are proportional."],
    formula: "a1/a2 = b1/b2 = c1/c2",
    example: "A (3,4,5) triangle and a (6,8,10) triangle are similar with a ratio of 2.",
    tips: ["Similar triangles have the same shape but different sizes (angles are equal)."],
    faq: [{ q: "Does AAA prove similarity?", a: "Yes, if all three angles are equal, the triangles are similar." }]
  },
  'area-of-a-hexagon': {
    intro: "Calculate the area of a regular hexagon given its side length.",
    howTo: ["Enter the side length (s).", "The tool calculates the area using the geometric formula."],
    formula: "Area = (3√3 / 2) × s²",
    example: "A hexagon with side 2 has area (3√3/2)*4 = 6√3 ≈ 10.39.",
    tips: ["A hexagon is made of 6 equilateral triangles."],
    faq: [{ q: "What is a regular hexagon?", a: "A hexagon where all sides and internal angles are equal." }]
  },
  'area-of-a-pentagon': {
    intro: "Calculate the area of a regular pentagon based on its side length.",
    howTo: ["Enter the length of one side (s).", "The tool applies the geometric constant for pentagons."],
    formula: "Area = ¼√(5(5+2√5)) × s²",
    example: "A pentagon with side 4 has area ≈ 27.53.",
    tips: ["A regular pentagon has five equal sides and five equal angles (108° each)."],
    faq: [{ q: "What is the apothem?", a: "The distance from the center to the midpoint of a side; it can also be used to find area (½ × perimeter × apothem)." }]
  },
  'volume-of-a-torus': {
    intro: "Find the volume of a torus (a doughnut-shaped object).",
    howTo: ["Enter the major radius (R), from center of hole to center of tube.", "Enter the minor radius (r), the radius of the tube itself."],
    formula: "V = 2π²Rr²",
    example: "If R=5 and r=2, Volume = 2 * π² * 5 * 4 ≈ 394.78.",
    tips: ["The major radius R must be greater than the minor radius r."],
    faq: [{ q: "What is a torus?", a: "A surface of revolution generated by revolving a circle in three-dimensional space about an axis coplanar with the circle." }]
  },
  'surface-area-of-a-cylinder': {
    intro: "Calculate the total surface area of a cylinder, including the top and bottom circles.",
    howTo: ["Enter the radius (r).", "Enter the height (h)."],
    formula: "SA = 2πrh + 2πr²",
    example: "Radius 3, Height 5: SA = 2π(15) + 2π(9) = 48π ≈ 150.8.",
    tips: ["Includes both the lateral area and two base areas."],
    faq: [{ q: "What if it's open?", a: "An open cylinder (like a pipe) only uses the lateral area 2πrh." }]
  },
  'regular-polygon-area': {
    intro: "Find the area of any regular polygon (equal sides and angles).",
    howTo: ["Enter the number of sides (n).", "Enter the length of one side (s)."],
    formula: "Area = (n × s²) / (4 × tan(π / n))",
    example: "An octagon (n=8) with side 2 has area ≈ 19.31.",
    tips: ["Works for any n ≥ 3. For n=3 it's a triangle, n=4 a square."],
    faq: [{ q: "Does the order matter?", a: "Ensure you use the correct number of sides for the shape." }]
  },
  'coordinate-geometry-solver': {
    intro: "Solve multiple coordinate geometry properties at once from two points.",
    howTo: ["Enter coordinates for Point 1.", "Enter coordinates for Point 2.", "Get Distance, Midpoint, Slope, and Line Equation immediately."],
    formula: "Various (Distance, Midpoint, Slope, Linear Equation)",
    example: "Points (0,0) and (3,4) give distance 5, midpoint (1.5, 2), slope 1.33, and equation y = 1.33x + 0.00.",
    tips: ["Use this as a one-stop-shop for segment analysis.", "The equation is calculated in slope-intercept form (y = mx + b)."],
    faq: [{ q: "What is slope-intercept form?", a: "A way to write the equation of a line using the slope (m) and the y-intercept (b)." }]
  },
  'force-calculator-f-ma': {
    intro: "Calculate net force using Newton's Second Law of Motion.",
    howTo: ["Enter the mass of the object.", "Enter the acceleration.", "View the force in Newtons (N)."],
    formula: "F = m * a",
    example: "A 10kg mass accelerating at 5m/s² experiences 50N of force.",
    tips: ["One Newton is the force needed to accelerate 1kg at 1m/s²."],
    faq: [{ q: "What is mass?", a: "The amount of matter in an object, usually measured in kilograms." }]
  },
  'momentum-calculator': {
    intro: "Find the quantity of motion an object has based on its mass and velocity.",
    howTo: ["Input mass and velocity.", "The tool calculates momentum (p)."],
    formula: "p = m * v",
    example: "A 2kg ball moving at 10m/s has 20kg·m/s of momentum.",
    tips: ["Momentum is a vector quantity, meaning it has both magnitude and direction."],
    faq: [{ q: "Is momentum conserved?", a: "Yes, in a closed system, total momentum before a collision equals total momentum after." }]
  },
  'kinetic-energy-calculator': {
    intro: "Calculate the energy an object possesses due to its motion.",
    howTo: ["Enter mass and velocity.", "View energy in Joules (J)."],
    formula: "KE = ½mv²",
    example: "A car with mass 1000kg moving at 20m/s has 200,000J of KE.",
    tips: ["Kinetic energy increases by the square of velocity, so doubling speed quadruples energy."],
    faq: [{ q: "Can KE be negative?", a: "No, mass is positive and v² is always positive, so KE is always positive or zero." }]
  },
  'potential-energy-calculator': {
    intro: "Find the energy stored in an object due to its position in a gravitational field.",
    howTo: ["Enter mass and height above ground.", "The tool assumes Earth's gravity (9.81m/s²)."],
    formula: "PE = m * g * h",
    example: "A 5kg rock 10m high has ~490J of potential energy.",
    tips: ["This assumes gravity is constant, which is true near Earth's surface."],
    faq: [{ q: "Where is the zero level?", a: "You can choose any point as zero height; energy is measured relative to that point." }]
  },
  'work-and-power-calculator': {
    intro: "Calculate work done by a force and the power (rate of doing work).",
    howTo: ["Enter force and distance for Work.", "Add time to see Power in Watts."],
    formula: "W = F * d, P = W / t",
    example: "Pushing with 50N for 10m does 500J of work. Doing it in 5s uses 100W of power.",
    tips: ["Work is zero if displacement is zero, no matter how much force you apply!"],
    faq: [{ q: "What is a Watt?", a: "A unit of power equal to one Joule per second." }]
  },
  'free-fall-calculator': {
    intro: "Solve for distance and velocity of an object falling under gravity (ignoring air resistance).",
    howTo: ["Enter the time of the fall.", "Get distance dropped and final impact velocity."],
    formula: "d = ½gt², v = gt",
    example: "An object dropped for 3s falls ~44.1m and reaches ~29.4m/s.",
    tips: ["This assumes initial velocity is zero (dropped, not thrown)."],
    faq: [{ q: "Does mass matter?", a: "In a vacuum, all objects fall at the same rate regardless of mass." }]
  },
  'projectile-motion-calculator': {
    intro: "Analyze the path of an object launched into the air at an angle.",
    howTo: ["Enter initial velocity.", "Enter the launch angle in degrees.", "View total range, height, and time."],
    formula: "R = (v²sin2θ)/g, H = (v²sin²θ)/2g",
    example: "Launching at 20m/s at 45° gives a range of ~40.8m.",
    tips: ["45 degrees is the optimal angle for maximum range on flat ground."],
    faq: [{ q: "What is the trajectory?", a: "A parabola, assuming no air resistance." }]
  },
  'centripetal-force-calculator': {
    intro: "Find the force required to keep an object moving in a circular path.",
    howTo: ["Enter mass, velocity, and the radius of the circle.", "Solve for the inward force (Fc)."],
    formula: "Fc = mv² / r",
    example: "1kg mass at 2m/s in a 2m radius requires 2N of force.",
    tips: ["Centripetal force always points toward the center of the rotation."],
    faq: [{ q: "What is centrifugal force?", a: "An 'apparent' force felt by the object, but centripetal is the 'real' physical force required." }]
  },
  'density-calculator': {
    intro: "Calculate the density of a substance from its mass and volume.",
    howTo: ["Enter mass in kilograms.", "Enter volume in cubic meters.", "Get density in kg/m³."],
    formula: "ρ = m / V",
    example: "A 1000kg block with volume 1m³ has density 1000kg/m³ (like water).",
    tips: ["Density relative to water is called specific gravity."],
    faq: [{ q: "What is density?", a: "Mass per unit volume of a substance." }]
  },
  'pressure-calculator': {
    intro: "Calculate physical pressure applied over a surface area.",
    howTo: ["Enter the total force applied.", "Enter the surface area.", "View pressure in Pascals (Pa)."],
    formula: "P = F / A",
    example: "500N applied over 2m² results in 250Pa of pressure.",
    tips: ["1 Pascal is equal to 1 Newton per square meter."],
    faq: [{ q: "What is atmospheric pressure?", a: "Standard sea-level pressure is about 101,325 Pa." }]
  },
  'buoyancy-calculator-archimedes': {
    intro: "Calculate the buoyant force acting on a submerged object according to Archimedes' Principle.",
    howTo: ["Enter the volume of fluid displaced.", "Enter the fluid density.", "Calculate the upward force."],
    formula: "Fb = ρ × g × V",
    example: "An object displacing 1m³ of water (1000kg/m³) experiences ~9807N of upward force.",
    tips: ["This force is equal to the weight of the displaced fluid."],
    faq: [{ q: "Why do things float?", a: "If the buoyant force is greater than or equal to the object's weight, it floats." }]
  },
  'gas-laws-calculator-pv-nrt': {
    intro: "Solve the Ideal Gas Law equation for any missing variable (P, V, n, or T).",
    howTo: ["Enter any three of: Pressure, Volume, Amount (moles), Temperature.", "The tool solves for the remaining variable."],
    formula: "PV = nRT",
    example: "1 mole at 298K in 0.024m³ has a pressure of ~103,000 Pa.",
    tips: ["Temperature must be in Kelvin (K = °C + 273.15).", "Uses R = 8.314 J/mol·K."],
    faq: [{ q: "What is an ideal gas?", a: "A theoretical gas whose particles do not interact and take up no space." }]
  },
  'ohms-law-calculator-v-ir': {
    intro: "Calculate Voltage, Current, or Resistance using Ohm's Law.",
    howTo: ["Enter any two values (V, I, or R).", "The tool calculates the third."],
    formula: "V = I × R",
    example: "A 6Ω resistor with 2A of current has a 12V drop across it.",
    tips: ["The fundamental law of electrical circuits."],
    faq: [{ q: "What if there is AC?", a: "In AC circuits, resistance is replaced by impedance (Z)." }]
  },
  'electrical-power-calculator': {
    intro: "Calculate electrical power output or consumption.",
    howTo: ["Enter Voltage and Current.", "OR enter Current and Resistance.", "OR enter Voltage and Resistance."],
    formula: "P = VI = I²R = V²/R",
    example: "A 120V appliance drawing 10A uses 1200 Watts.",
    tips: ["Power is the rate at which electrical energy is transferred."],
    faq: [{ q: "What is a kWh?", a: "A unit of energy; it's 1000 Watts used for one hour." }]
  },
  'capacitance-calculator': {
    intro: "Calculate capacitance, charge, or capacitive reactance.",
    howTo: ["Enter Charge and Voltage for Capacitance.", "Enter Frequency and Capacitance for Reactance."],
    formula: "C = Q / V, Xc = 1 / (2πfC)",
    example: "0.01C of charge at 100V is 100μF capacitance.",
    tips: ["Capacitors store energy in an electric field."],
    faq: [{ q: "What is reactance?", a: "Opposition to current flow in AC circuits, measured in Ohms." }]
  },
  'inductance-calculator': {
    intro: "Calculate inductance, stored energy, or inductive reactance.",
    howTo: ["Enter Energy and Current for Inductance.", "Enter Frequency and Inductance for Reactance."],
    formula: "L = 2E / I², Xl = 2πfL",
    example: "5J stored at 2A current requires 2.5H of inductance.",
    tips: ["Inductors store energy in a magnetic field."],
    faq: [{ q: "What is a Henry?", a: "The unit of inductance (H)." }]
  },
  'wavelength-frequency-calculator': {
    intro: "Calculate the wavelength or frequency of an electromagnetic wave.",
    howTo: ["Enter frequency to find wavelength.", "Enter wavelength to find frequency."],
    formula: "λ = c / f, f = c / λ",
    example: "A frequency of 100MHz has a wavelength of 2.998 meters.",
    tips: ["'c' is the speed of light (approx 3 x 10⁸ m/s)."],
    faq: [{ q: "What is wavelength?", a: "The distance between consecutive crests of a wave." }]
  },
  'wavelength-and-frequency': {
    intro: "Calculate the wavelength or frequency of an electromagnetic wave. Wavelength is the distance between consecutive crests of a wave, while frequency is the number of waves that pass a point in one second. Their product is always equal to the speed of light (c) in a vacuum.",
    howTo: ["Enter frequency (f) in Hertz (Hz) to find wavelength (λ).", "Alternatively, enter wavelength in meters (m) to find frequency.", "View the result and the corresponding formula applied."],
    formula: "λ = c / f or f = c / λ (where c ≈ 3 × 10⁸ m/s)",
    example: "An FM radio station at 100 MHz (100,000,000 Hz) has a wavelength of λ = 300,000,000 / 100,000,000 = 3 meters.",
    tips: ["High frequency waves have short wavelengths.", "Low frequency waves have long wavelengths."],
    faq: [{ q: "What is 'c'?", a: "It is the speed of light, approximately 299,792,458 meters per second." }]
  },
  'snells-law-calculator': {
    intro: "Calculate the angle of refraction using Snell's Law.",
    howTo: ["Enter refractive index of both mediums.", "Enter the angle of incidence."],
    formula: "n1 sinθ1 = n2 sinθ2",
    example: "Light passing from air (n=1) to water (n=1.33) at 45° refracts at ~32.1°.",
    tips: ["Ensure angles are in degrees."],
    faq: [{ q: "What is refractive index?", a: "A measure of how much light slows down in a medium." }]
  },
  'snells-law-refraction': {
    intro: "Snell's Law (also known as the Law of Refraction) describes the relationship between the angles of incidence and refraction for a wave passing through an interface between two different isotropic media, such as air and water.",
    howTo: ["Enter the refractive index of the source medium (n1).", "Enter the angle of incidence (θ1).", "Enter the refractive index of the target medium (n2).", "Calculate the angle of refraction (θ2)."],
    formula: "n1 sin(θ1) = n2 sin(θ2)",
    example: "Light entering water (n=1.33) from air (n=1.0) at a 45° angle will refract at ~32.1°.",
    tips: ["Total internal reflection occurs when light travels from a denser medium to a less dense one at an angle greater than the critical angle."],
    faq: [{ q: "What is refraction?", a: "The bending of light as it passes from one medium to another with a different density." }]
  },
  'doppler-effect-calculator': {
    intro: "Calculate the observed frequency for a moving source or observer.",
    howTo: ["Enter source frequency.", "Enter velocities of source and observer."],
    formula: "f_obs = f_s * (v + v_o) / (v - v_s)",
    example: "A 440Hz siren approaching at 30m/s sounds like 482Hz.",
    tips: ["Positive velocity means moving towards each other."],
    faq: [{ q: "What is Doppler Effect?", a: "The change in frequency of a wave in relation to an observer moving relative to the source." }]
  },
  'heat-transfer-calculator': {
    intro: "Calculate the heat energy transferred based on mass and temperature change.",
    howTo: ["Enter mass and specific heat capacity.", "Enter the change in temperature."],
    formula: "Q = mcΔT",
    example: "Heating 1kg of water by 10°C requires 41,840 Joules.",
    tips: ["Specific heat of water is 4184 J/kg·K."],
    faq: [{ q: "What is Joules?", a: "The unit of energy (J)." }]
  },
  'specific-heat-calculator': {
    intro: "Determine the specific heat capacity of a substance.",
    howTo: ["Enter heat energy added (Q).", "Enter mass and temperature change."],
    formula: "c = Q / (mΔT)",
    example: "1000J heating 1kg by 1°C means c = 1000 J/kg·K.",
    tips: ["Specific heat is a material property."],
    faq: [{ q: "What is ΔT?", a: "The difference between final and initial temperature." }]
  },
  'torque-calculator': {
    intro: "Calculate torque based on force and lever arm distance.",
    howTo: ["Enter force and distance from pivot.", "Enter angle if not perpendicular."],
    formula: "τ = rF sinθ",
    example: "10N applied at 0.5m perpendicularly gives 5 Nm of torque.",
    tips: ["Torque is the rotational equivalent of force."],
    faq: [{ q: "What is the unit of torque?", a: "Newton-meters (Nm)." }]
  },
  'friction-calculator': {
    intro: "Calculate frictional force or coefficient of friction.",
    howTo: ["Enter normal force.", "Enter friction coefficient (μ)."],
    formula: "F_f = μ * F_n",
    example: "A 100N object on a surface with μ=0.3 has 30N friction.",
    tips: ["Static friction is usually higher than kinetic friction."],
    faq: [{ q: "What is normal force?", a: "The force perpendicular to the surfaces in contact." }]
  },
  'angular-velocity-calculator': {
    intro: "Convert between linear and angular velocity.",
    howTo: ["Enter linear velocity and radius.", "Alternatively enter angular velocity."],
    formula: "ω = v / r, v = ωr",
    example: "A point moving at 10m/s at 2m radius has ω = 5 rad/s.",
    tips: ["Angular velocity is measured in radians per second."],
    faq: [{ q: "How many radians in a circle?", a: "2π radians (approx 6.28)." }]
  },
  'hookes-law-calculator': {
    intro: "Calculate the force exerted by a spring based on its displacement.",
    howTo: ["Enter spring constant (k).", "Enter the displacement distance (x)."],
    formula: "F = kx",
    example: "A spring with k=500 N/m stretched by 0.1m exerts 50N of force.",
    tips: ["The force is restorative, meaning it acts towards the equilibrium."],
    faq: [{ q: "What is k?", a: "The spring constant, representing stiffness." }]
  },
  'mass-energy-equivalence-calculator': {
    intro: "Calculate the energy equivalent of a given mass using Einstein's famous equation.",
    howTo: ["Enter the mass in kilograms."],
    formula: "E = mc²",
    example: "1 gram of mass contains approx 9 x 10¹³ Joules of energy.",
    tips: ["'c' is the speed of light, squared in the formula."],
    faq: [{ q: "Is energy matter?", a: "Einstein showed they are different forms of the same thing." }]
  },
  'half-life-calculator': {
    intro: "Calculate the remaining amount of a substance after radioactive decay.",
    howTo: ["Enter initial amount and half-life period.", "Enter time elapsed."],
    formula: "N(t) = N₀ * (1/2)^(t/t½)",
    example: "100g of Carbon-14 (half-life 5730y) leaves ~88.6g after 1000 years.",
    tips: ["Half-life is the time for half the substance to decay."],
    faq: [{ q: "Is decay linear?", a: "No, it's exponential." }]
  },
  'escape-velocity-calculator': {
    intro: "Calculate the velocity needed to escape a celestial body's gravity.",
    howTo: ["Enter body mass and radius."],
    formula: "vₑ = √(2GM/R)",
    example: "Earth's escape velocity is approximately 11,200 m/s.",
    tips: ["Higher mass means higher escape velocity."],
    faq: [{ q: "Does mass of object matter?", a: "No, escape velocity is independent of the escaping object's mass." }]
  },
  'loan-calculator': {
    intro: "The Loan Calculator is a versatile tool for estimating monthly payments and total interest for personal, business, or student loans. Understanding your debt obligations before signing a contract helps you manage your budget and choose the most affordable financing option.",
    howTo: ["Enter the total principal amount you intend to borrow.", "Input the annual interest rate.", "Select the loan term in years.", "Review the monthly payment and total cost of the loan."],
    formula: "M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ]",
    example: "A $10,000 loan at 8% for 3 years results in a monthly payment of $313.36.",
    tips: ["Compare different rates and terms to see how they impact your monthly cash flow."],
    faq: [{ q: "What is an unsecured loan?", a: "A loan that doesn't require collateral, usually based on your creditworthiness." }]
  },
  'car-loan-payment-calculator': {
    intro: "Estimate your monthly car payments using our specialized Auto Loan Calculator. It accounts for trade-ins, sales tax, and down payments to give you a realistic picture of your vehicle financing.",
    howTo: ["Enter the vehicle price.", "Enter your trade-in value and down payment.", "Input the sales tax percentage.", "Choose the loan term (often in months for cars) and interest rate."],
    formula: "Loan = (Price - TradeIn) * (1 + Tax) - DownPayment; Then use standard loan formula.",
    example: "A $30,000 car with a $5,000 trade-in and 7% tax results in a monthly payment of ~$480 at 5% for 60 months.",
    tips: ["Many car loans are quoted in months (e.g., 60 or 72 months)."],
    faq: [{ q: "How does trade-in affect my loan?", a: "It acts like a down payment, reducing the amount you need to finance directly." }]
  },
  'amortization-schedule-calculator': {
    intro: "An Amortization Schedule shows how each payment is split between principal and interest over the life of a loan. It tracks your declining balance and helps you see when you'll reach major equity milestones.",
    howTo: ["Enter your loan amount and interest rate.", "Input the term of the loan.", "Review the month-by-month or year-by-year breakdown of your payments."],
    formula: "Interest_p = Balance * i; Principal_p = Payment - Interest_p",
    example: "On a 30-year mortgage, early payments are mostly interest, while later payments are mostly principal.",
    tips: ["Making extra payments early in the schedule can save massive amounts of interest."],
    faq: [{ q: "What is 'negative amortization'?", a: "When your payment is less than the interest due, causing your loan balance to actually increase." }]
  },
  'investment-calculator': {
    intro: "The Investment Calculator helps you project the future value of your savings. Whether you're planning for retirement or a specific purchase, this tool factors in compound interest and regular contributions to show potential wealth growth.",
    howTo: ["Enter your starting principal.", "Input your expected annual return (interest rate).", "Specify the investment term in years.", "Add any monthly contributions you plan to make."],
    formula: "FV = P(1+r)^t + C[((1+r)^t - 1)/r]",
    example: "Investing $1,000 today plus $100/month at 7% for 20 years results in ~$52,000.",
    tips: ["The 'Rule of 72' is a quick way to estimate when your money will double: 72 / rate."],
    faq: [{ q: "Is the interest rate guaranteed?", a: "No, investment rates usually fluctuate. This tool uses a fixed average for projection." }]
  },
  'simple-interest-calculator': {
    intro: "Simple interest is a quick method for calculating the interest charge on a loan or investment. It's calculated only on the principal amount, making it distinct from compound interest.",
    howTo: ["Enter the principal amount.", "Input the annual interest rate.", "Enter the time in years."],
    formula: "I = P * r * t",
    example: "Interest on $1,000 at 5% for 3 years is $150.",
    tips: ["Simple interest is common for short-term loans and certain types of bonds."],
    faq: [{ q: "What's the difference between simple and compound interest?", a: "Simple interest doesn't earn money on previous interest; compound interest does." }]
  },
  'compound-interest-calculator': {
    intro: "Compound interest is 'interest on interest.' This calculator shows how your money grows exponentially when earnings are reinvested back into the principal.",
    howTo: ["Enter the principal amount.", "Input the annual interest rate.", "Specify the term and compounding frequency (e.g., Monthly, Yearly)."],
    formula: "A = P(1 + r/n)^(nt)",
    example: "$1,000 compounded monthly at 5% for 10 years grows to ~$1,647.",
    tips: ["Compounding more frequently (e.g., daily vs. yearly) results in more growth over time."],
    faq: [{ q: "What is APR vs APY?", a: "APR is the nominal rate; APY is the effective annual rate including compounding." }]
  },
  'roi-calculator': {
    intro: "Return on Investment (ROI) is a popular profitability ratio used to evaluate the efficiency of an investment. It measures the gain or loss relative to its initial cost.",
    howTo: ["Enter the final value of your investment.", "Enter the initial cost or amount invested.", "Review the percentage return and net profit."],
    formula: "ROI = ((Gain - Cost) / Cost) * 100",
    example: "Buying a stock for $1,000 and selling for $1,500 gives a 50% ROI.",
    tips: ["Compare ROI across different assets to see where your money performs best."],
    faq: [{ q: "Can ROI be negative?", a: "Yes, if the final value is less than the cost, you have a negative ROI (a loss)." }]
  },
  'savings-goal-calculator': {
    intro: "The Savings Goal Calculator helps you determine how much money you need to save each month to reach a specific financial target by a certain date. It accounts for your existing balance and the interest you expect to earn.",
    howTo: ["Enter your current savings balance.", "Set your target goal amount.", "Input the annual interest rate.", "Specify the time frame in years.", "The calculator will show your required monthly deposit."],
    formula: "Solving FV of annuity for payment C.",
    example: "To reach $50,000 from $0 in 10 years at 5% interest, you need to save ~$322 per month.",
    tips: ["Even small increases in your monthly savings can significantly shorten the time needed to reach your goal."],
    faq: [{ q: "Should I include inflation?", a: "It's wise to set a slightly higher target to account for future purchasing power." }]
  },
  'retirement-calculator': {
    intro: "Determine if you're on track for a comfortable retirement. This tool calculates your projected 'nest egg' based on current savings, future contributions, and expected returns, then estimates your sustainable annual income.",
    howTo: ["Enter your current age and planned retirement age.", "Input your current savings and monthly contributions.", "Set your expected annual return and withdrawal rate (often 4%).", "Review your projected final balance and monthly income."],
    formula: "FV of Principal + FV of Annuity",
    example: "A 30-year-old with $10,000 saved, contributing $500/month at 7%, will have ~$840,000 at age 65.",
    tips: ["The '4% Rule' is a common benchmark for sustainable retirement withdrawals."],
    faq: [{ q: "What withdrawal rate should I use?", a: "4% is standard, but some prefer 3% for more safety or 5% for more initial income." }]
  },
  '401k-calculator': {
    intro: "A 401k Calculator helps you project the growth of your employer-sponsored retirement account. It specifically highlights the power of employer matching, which is essentially 'free money' for your future.",
    howTo: ["Enter your current 401k balance.", "Input your monthly contribution amount.", "Enter the percentage your employer matches.", "Specify the expected annual return and years until retirement."],
    formula: "FV = P(1+i)^n + [C*(1+Match)] * [((1+i)^n - 1)/i]",
    example: "Contributing $500/month with a 50% employer match increases your effective investment to $750/month.",
    tips: ["Always contribute enough to get the full employer match; it's an immediate 100% or 50% return."],
    faq: [{ q: "What is vesting?", a: "The period of time you must work for an employer before you fully own their matching contributions." }]
  },
  'present-value-calculator': {
    intro: "Present Value (PV) determines what a future sum of money is worth today, given a specific rate of return (the discount rate). It's a fundamental concept in finance used to evaluate the value of future cash flows.",
    howTo: ["Enter the future amount you expect to receive.", "Input the annual interest (discount) rate.", "Specify the time period in years.", "The result is the amount you would need to invest today to reach that future sum."],
    formula: "PV = FV / (1 + r)^t",
    example: "The present value of $10,000 to be received in 5 years at a 5% discount rate is ~$7,835.",
    tips: ["A higher discount rate results in a lower present value."],
    faq: [{ q: "Why is PV important?", a: "It helps you compare money today versus money in the future, accounting for the 'time value of money'." }]
  },
  'future-value-calculator': {
    intro: "Future Value (FV) calculates how much an investment made today will be worth in the future, factoring in compound interest. This tool is essential for understanding the long-term potential of your savings.",
    howTo: ["Enter your starting principal.", "Input the annual interest rate.", "Specify the investment term in years.", "Include any recurring monthly contributions."],
    formula: "FV = P(1 + r/n)^(nt)",
    example: "$5,000 invested today at 6% for 10 years will grow to ~$9,042.",
    tips: ["Time is the most powerful factor in future value; starting early makes a massive difference."],
    faq: [{ q: "What is compounding?", a: "Earning interest on your previous interest, leading to exponential growth." }]
  },
  'annuity-payout-calculator': {
    intro: "Calculate the periodic payments you can receive from a lump sum investment (an annuity). This is often used by retirees to determine how much they can spend each month without running out of money too quickly.",
    howTo: ["Enter the total amount of your lump sum.", "Input the annual interest rate earned by the fund.", "Specify the payout term in years.", "Review the monthly payment amount."],
    formula: "P = (r * PV) / (1 - (1 + r)^-n)",
    example: "A $200,000 lump sum at 5% interest can pay out ~$1,073 per month for 30 years.",
    tips: ["If you only withdraw the interest earned, your principal remains intact forever."],
    faq: [{ q: "What is a fixed annuity?", a: "A contract that guarantees a specific payout for a set period or for life." }]
  },
  'lease-vs-buy-calculator': {
    intro: "Deciding between leasing or buying a car? This calculator compares the total costs of both options over a specific period, factoring in depreciation, monthly payments, and residual value.",
    howTo: ["Enter the vehicle price and expected APR.", "Input the lease term and monthly lease payment.", "Specify the car's expected residual value (worth) at the end of the term.", "Compare the total out-of-pocket costs and equity."],
    formula: "Compares Total Loan Payments - Residual Value vs. Total Lease Payments",
    example: "Leasing might have lower monthly payments, but buying often results in a lower 'net cost' because you own the asset at the end.",
    tips: ["Leasing is generally better if you want a new car every few years and drive low mileage."],
    faq: [{ q: "What is residual value?", a: "The estimated value of the car at the end of the lease term." }]
  },
  'credit-card-payoff': {
    intro: "The Credit Card Payoff Calculator helps you determine how long it will take to pay off your credit card balance based on your monthly payment, or how much you need to pay each month to be debt-free by a specific date. High-interest credit card debt can accumulate quickly, so understanding your payoff timeline is essential for financial planning and debt reduction strategies.",
    howTo: [
      "Enter your current credit card balance.",
      "Input the annual interest rate (APR) of the card.",
      "Choose between 'Fixed Monthly Payment' or 'Payoff Timeframe' mode.",
      "If using 'Fixed Monthly Payment', enter how much you plan to pay each month.",
      "If using 'Payoff Timeframe', enter the number of months until you want to be debt-free.",
      "Review the total interest you'll pay and your estimated payoff date."
    ],
    formula: "For fixed payments: The calculator uses an iterative interest calculation: New Balance = (Remaining Balance * (1 + Monthly Rate)) - Payment. For a fixed timeframe: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ], where M is the required payment, P is the balance, i is the monthly rate, and n is the total number of months.",
    example: "If you have a $5,000 balance at 18% APR and pay $200 monthly, it will take 32 months to pay off. You will pay $1,316 in total interest. If you want to pay it off in 24 months, you would need to pay approximately $250 per month.",
    tips: [
      "Always try to pay more than the minimum payment to avoid long-term interest costs.",
      "Consider a balance transfer to a 0% APR card if you have a high balance and good credit.",
      "Stop charging new purchases to the card while you are in payoff mode."
    ],
    faq: [
      { q: "How is credit card interest calculated?", a: "Most cards use an average daily balance method, but this calculator approximates using a monthly compounding interest rate for simplicity." },
      { q: "What is the 'Timeframe' mode?", a: "It calculates the exact monthly payment needed to reach a zero balance within your specified goal (e.g., 12 months)." },
      { q: "Does this account for new purchases?", a: "No, this calculator assumes no new charges are added to the balance during the payoff period." },
      { q: "Why is my payoff taking so long?", a: "If your payment is only slightly higher than the interest charged each month, very little goes toward the principal, extending the payoff period significantly." }
    ]
  },
  'credit-card-payoff-calculator': {
    intro: "The Credit Card Payoff Calculator helps you determine how long it will take to pay off your credit card balance based on your monthly payment, or how much you need to pay each month to be debt-free by a specific date. High-interest credit card debt can accumulate quickly, so understanding your payoff timeline is essential for financial planning and debt reduction strategies.",
    howTo: [
      "Enter your current credit card balance.",
      "Input the annual interest rate (APR) of the card.",
      "Choose between 'Fixed Monthly Payment' or 'Payoff Timeframe' mode.",
      "If using 'Fixed Monthly Payment', enter how much you plan to pay each month.",
      "If using 'Payoff Timeframe', enter the number of months until you want to be debt-free.",
      "Review the total interest you'll pay and your estimated payoff date."
    ],
    formula: "For fixed payments: The calculator uses an iterative interest calculation: New Balance = (Remaining Balance * (1 + Monthly Rate)) - Payment. For a fixed timeframe: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ], where M is the required payment, P is the balance, i is the monthly rate, and n is the total number of months.",
    example: "If you have a $5,000 balance at 18% APR and pay $200 monthly, it will take 32 months to pay off. You will pay $1,316 in total interest. If you want to pay it off in 24 months, you would need to pay approximately $250 per month.",
    tips: [
      "Always try to pay more than the minimum payment to avoid long-term interest costs.",
      "Consider a balance transfer to a 0% APR card if you have a high balance and good credit.",
      "Stop charging new purchases to the card while you are in payoff mode."
    ],
    faq: [
      { q: "How is credit card interest calculated?", a: "Most cards use an average daily balance method, but this calculator approximates using a monthly compounding interest rate for simplicity." },
      { q: "What is the 'Timeframe' mode?", a: "It calculates the exact monthly payment needed to reach a zero balance within your specified goal (e.g., 12 months)." },
      { q: "Does this account for new purchases?", a: "No, this calculator assumes no new charges are added to the balance during the payoff period." },
      { q: "Why is my payoff taking so long?", a: "If your payment is only slightly higher than the interest charged each month, very little goes toward the principal, extending the payoff period significantly." }
    ]
  },
  'student-loan-refinance': {
    intro: "The Student Loan Refinance Calculator helps you determine if refinancing your student loans can save you money. By comparing your current monthly payments and interest rates with potential new loan terms, you can see how much you could save each month and over the entire life of the loan. Refinancing can be a powerful tool for reducing debt faster or lowering your monthly financial burden.",
    howTo: [
      "Enter your total current student loan balance.",
      "Input your current monthly payment and interest rate.",
      "Enter the new interest rate you've been offered.",
      "Specify the new loan term in years.",
      "Review the monthly savings and total interest savings.",
      "Note the total cost of the new loan compared to your current path."
    ],
    formula: "Savings = (Current Monthly Payment * Remaining Months) - (New Monthly Payment * New Loan Term in Months). New Monthly Payment (M) is calculated as: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ], where P is the balance, i is the monthly interest rate, and n is the number of months.",
    example: "If you have $50,000 in loans at 6.8% interest and a $575 monthly payment, and you refinance to 4.5% for 10 years, your new payment would be $518. You would save $57 per month and thousands in interest over time.",
    tips: [
      "Check if your loans are federal or private; refinancing federal loans into private ones means losing federal protections like income-driven repayment plans.",
      "Shop around with multiple lenders to find the lowest fixed or variable interest rates.",
      "A shorter term means higher monthly payments but significantly less interest paid in total."
    ],
    faq: [
      { q: "Should I refinance my federal student loans?", a: "Only if you are certain you won't need federal benefits like Public Service Loan Forgiveness (PSLF) or deferment options, as these are lost when you refinance with a private lender." },
      { q: "How much can I save by refinancing?", a: "Savings depend on the difference in interest rates and the length of the new term. Even a 1% lower rate can save thousands on a large balance." },
      { q: "Does refinancing hurt my credit score?", a: "The initial hard inquiry might cause a small, temporary dip, but consistent payments on the new loan can improve your score over time." },
      { q: "Can I refinance multiple loans at once?", a: "Yes, this is typically called consolidation and refinancing, where multiple loans are combined into a single new loan with one interest rate." }
    ]
  },
  'student-loan-refinance-calculator': {
    intro: "The Student Loan Refinance Calculator helps you determine if refinancing your student loans can save you money. By comparing your current monthly payments and interest rates with potential new loan terms, you can see how much you could save each month and over the entire life of the loan. Refinancing can be a powerful tool for reducing debt faster or lowering your monthly financial burden.",
    howTo: [
      "Enter your total current student loan balance.",
      "Input your current monthly payment and interest rate.",
      "Enter the new interest rate you've been offered.",
      "Specify the new loan term in years.",
      "Review the monthly savings and total interest savings.",
      "Note the total cost of the new loan compared to your current path."
    ],
    formula: "Savings = (Current Monthly Payment * Remaining Months) - (New Monthly Payment * New Loan Term in Months). New Monthly Payment (M) is calculated as: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ], where P is the balance, i is the monthly interest rate, and n is the number of months.",
    example: "If you have $50,000 in loans at 6.8% interest and a $575 monthly payment, and you refinance to 4.5% for 10 years, your new payment would be $518. You would save $57 per month and thousands in interest over time.",
    tips: [
      "Check if your loans are federal or private; refinancing federal loans into private ones means losing federal protections like income-driven repayment plans.",
      "Shop around with multiple lenders to find the lowest fixed or variable interest rates.",
      "A shorter term means higher monthly payments but significantly less interest paid in total."
    ],
    faq: [
      { q: "Should I refinance my federal student loans?", a: "Only if you are certain you won't need federal benefits like Public Service Loan Forgiveness (PSLF) or deferment options, as these are lost when you refinance with a private lender." },
      { q: "How much can I save by refinancing?", a: "Savings depend on the difference in interest rates and the length of the new term. Even a 1% lower rate can save thousands on a large balance." },
      { q: "Does refinancing hurt my credit score?", a: "The initial hard inquiry might cause a small, temporary dip, but consistent payments on the new loan can improve your score over time." },
      { q: "Can I refinance multiple loans at once?", a: "Yes, this is typically called consolidation and refinancing, where multiple loans are combined into a single new loan with one interest rate." }
    ]
  },
  'debt-consolidation': {
    intro: "Simplify your finances by combining multiple high-interest debts into a single, lower-interest loan. This calculator helps you compare the monthly and total costs of your current debts versus a consolidated loan.",
    howTo: ["Enter the total amount of combined debt.", "Input the new consolidated interest rate.", "Choose the repayment term in years.", "Review the new monthly payment and total potential interest savings."],
    formula: "Savings = (Current Total Monthly Payment * Time) - (Consolidated Payment * Time)",
    example: "Consolidating $20,000 at 18% APR with a $600 payment into a $400 payment at 10% can save you hundreds monthly.",
    tips: ["Look for loans with no origination fees to maximize savings.", "Avoid taking on new debt once you have consolidated your existing balances."],
    faq: [{ q: "Will debt consolidation help my credit score?", a: "It can help by lowering your credit utilization ratio, but the new loan will add a hard inquiry to your report." }]
  },
  'debt-consolidation-calculator': {
    intro: "Simplify your finances by combining multiple high-interest debts into a single, lower-interest loan. This calculator helps you compare the monthly and total costs of your current debts versus a consolidated loan.",
    howTo: ["Enter the total amount of combined debt.", "Input the new consolidated interest rate.", "Choose the repayment term in years.", "Review the new monthly payment and total potential interest savings."],
    formula: "Standard Loan Formula applied to total combined principal.",
    example: "Consolidating $15,000 of debt at 20% into a 10% loan can save you thousands in interest over time.",
    tips: ["Avoid creating new debt once you've consolidated, or you'll double your financial burden."],
    faq: [{ q: "Will debt consolidation hurt my credit score?", a: "It may cause a small, temporary dip but often improves your score in the long run by lowering utilization." }]
  },
  'net-worth-calculator': {
    intro: "Your net worth is a snapshot of your overall financial health. It's the difference between everything you own (assets) and everything you owe (liabilities). Tracking this over time is key to long-term wealth building.",
    howTo: ["List all assets: cash, property, investments, car value.", "List all liabilities: mortgage, student loans, credit card debt.", "Review your total net worth and asset-to-liability ratio."],
    formula: "Net Worth = Total Assets - Total Liabilities",
    example: "If you have $500,000 in assets and $200,000 in debt, your net worth is $300,000.",
    tips: ["Focus on increasing income-producing assets while aggressively paying down high-interest debt."],
    faq: [{ q: "How often should I check my net worth?", a: "Quarterly or annually is sufficient to track long-term progress." }]
  },
  'inflation-calculator': {
    intro: "Inflation reduces the purchasing power of your money over time. This calculator helps you see how much a specific sum today will be worth in the future, or what a future sum is worth in today's money.",
    howTo: ["Enter a current dollar amount.", "Input the expected annual inflation rate (historical avg is ~3%).", "Specify the number of years.", "See the adjusted relative value."],
    formula: "FV = PV * (1 + inflation)^t",
    example: "$100 today at 3% inflation for 10 years will feel like $74.41 in purchasing power.",
    tips: ["Investments that return less than the inflation rate effectively lose money over time."],
    faq: [{ q: "What is CPI?", a: "The Consumer Price Index, a common measure of inflation for household goods." }]
  },
  'currency-converter': {
    intro: "Quickly convert amounts between different currencies using a custom exchange rate. This tool is perfect for travelers, online shoppers, and international business planning.",
    howTo: ["Enter the amount in your source currency.", "Input the current exchange rate (e.g., 1 USD = 0.92 EUR).", "Review the converted target amount."],
    formula: "Target = Source * Rate",
    example: "Converting $100 USD to Euros at a rate of 0.92 results in 92.00 EUR.",
    tips: ["Be aware that bank exchange rates often include a small markup or 'spread'."],
    faq: [{ q: "Where can I find current rates?", a: "Most financial news sites or searching 'USD to [Currency]' on Google will show real-time market rates." }]
  },
  'stock-profit-calculator': {
    intro: "Calculate the total profit or loss from your stock market trades. This tool accounts for your buy price, sell price, and the number of shares to show your total return and ROI.",
    howTo: ["Enter your purchase price per share.", "Input your selling price (or current market price).", "Enter the number of shares traded.", "Review your total profit/loss and percentage return."],
    formula: "Profit = (SellPrice - BuyPrice) * Shares; ROI = (Profit / Cost) * 100",
    example: "Bought 10 shares at $100, sold at $150. Total profit: $500 (50% ROI).",
    tips: ["Remember to factor in brokerage fees or taxes for a truly accurate net profit figure."],
    faq: [{ q: "What is 'unrealized' profit?", a: "The profit you have on paper before you actually sell the shares." }]
  },
  'dividend-yield-calculator': {
    intro: "Dividend yield measures the cash flow you receive from each dollar invested in a stock. It's an important metric for income-focused investors and dividend growth strategies.",
    howTo: ["Enter the current stock price.", "Input the annual dividend amount per share.", "Review the percentage yield."],
    formula: "Yield = (Annual Dividend / Stock Price) * 100",
    example: "A stock priced at $100 paying $4 annually has a 4% dividend yield.",
    tips: ["A very high yield can sometimes indicate a 'dividend trap' if the company's financials aren't stable."],
    faq: [{ q: "How often are dividends paid?", a: "Most US companies pay quarterly, but some pay monthly or semi-annually." }]
  },
  'black-scholes-option-calculator': {
    intro: "The Black-Scholes model is a mathematical model for estimating the theoretical value of derivatives and other financial instruments. It is particularly used for valuing European-style stock options.",
    howTo: ["Input the current stock price.", "Enter the strike price of the option.", "Input the annual risk-free interest rate.", "Enter the time to expiration in years.", "Input the implied volatility of the stock."],
    formula: "C = S*N(d1) - K*e^(-rT)*N(d2)",
    example: "A stock at $100 with a $105 strike, 1 year to expiry, 5% risk-free rate, and 20% volatility results in a theoretical call price.",
    tips: ["Remember that Black-Scholes assumes constant volatility, which is rarely true in real markets."],
    faq: [{ q: "What is d1 and d2?", a: "They are intermediate calculations representing the probability of the option finishing in the money." }]
  },
  'cryptocurrency-profit-calc': {
    intro: "The Cryptocurrency Profit Calculator helps you determine the gains or losses from your crypto investments. Whether you're trading Bitcoin, Ethereum, or altcoins, this tool accounts for buy and sell prices, investment amounts, and trading fees to give you a clear picture of your net profit.",
    howTo: [
      "Enter the price per coin when you bought the cryptocurrency.",
      "Enter the price per coin when you sold (or plan to sell).",
      "Input the total amount you invested (in your base currency).",
      "Add any purchase or selling fees charged by your exchange.",
      "Review your net profit, ROI percentage, and total exit value."
    ],
    formula: "Profit = ((Sell Price - Buy Price) * (Investment / Buy Price)) - Fees. ROI = (Net Profit / (Investment + Buy Fees)) * 100.",
    example: "If you bought $1,000 of Bitcoin at $30,000 and sold it at $45,000 with $10 in total fees, your profit would be $490 (a 49.0% return).",
    tips: [
      "Always include your exchange's maker/taker fees for an accurate calculation.",
      "Remember that crypto returns may be subject to capital gains tax in your jurisdiction.",
      "Consider using the 'Investment Amount' mode if you don't know the exact number of coins you hold."
    ],
    faq: [
      { q: "What is ROI?", a: "Return on Investment measures the efficiency of an investment as a percentage of the initial cost." },
      { q: "Does this account for GAS fees?", a: "Yes, you should add any network (GAS) fees into the 'Total Fees' field." }
    ]
  },
  'cryptocurrency-profit-calculator': {
    intro: "Track the potential profit or loss from your cryptocurrency investments. This calculator handles tiny fractions and large price movements common in the crypto market.",
    howTo: ["Enter the price at which you bought the crypto.", "Input the price at which you sold (or current market price).", "Enter the amount of coins you hold.", "Review your total profit and ROI."],
    formula: "Profit = (SellPrice - BuyPrice) * Amount",
    example: "Bought 0.5 BTC at $40,000, sold at $45,000. Profit: $2,500.",
    tips: ["Don't forget to account for gas fees or exchange trading fees which can eat into small profits."],
    faq: [{ q: "Does this include taxes?", a: "No, this is a gross profit calculator. You should consult a tax professional for capital gains obligations." }]
  },
  'budget-planner': {
    intro: "The Budget Planner is a comprehensive tool for managing your personal finances. By tracking your monthly income against your essential and discretionary expenses, you can identify spending patterns, prioritize savings, and work toward your financial goals using popular methods like the 50/30/20 rule.",
    howTo: [
      "Enter your total monthly take-home income.",
      "Input your fixed housing costs (rent/mortgage, utilities).",
      "Enter variable expenses like food, transport, and entertainment.",
      "Specify your monthly savings or debt repayment goals.",
      "Review the breakdown of your spending vs. income surplus."
    ],
    formula: "Net Surplus = Total Monthly Income - (Housing + Food + Transport + Debt + Other Expenses).",
    example: "With an income of $4,000 and total expenses of $3,200, you have an $800 surplus that can be allocated to savings or investments.",
    tips: [
      "Follow the 50/30/20 rule: 50% for Needs, 30% for Wants, and 20% for Savings.",
      "Review your 'discretionary' spending categories first if you need to cut costs.",
      "Automate your savings to treat them as a non-negotiable expense."
    ],
    faq: [
      { q: "What is the 50/30/20 rule?", a: "A rule of thumb where you spend 50% of income on needs, 30% on wants, and 20% on savings and debt." },
      { q: "How often should I update my budget?", a: "Ideally once a month to reflect changes in income or unexpected expenses." }
    ]
  },
  'budget-planner-calculator': {
    intro: "Take control of your finances with a simple monthly budget planner. compare your income against your essential expenses to see how much you have left for savings or discretionary spending.",
    howTo: ["Enter your total monthly after-tax income.", "Input your fixed costs like housing, utilities, and transport.", "Enter variable costs like food and entertainment.", "Review your expense-to-income ratio."],
    formula: "Remaining = Income - Total Expenses",
    example: "Income of $5,000 with $3,500 in expenses leaves $1,500 for savings and goals.",
    tips: ["The 50/30/20 rule is a great starting point: 50% Needs, 30% Wants, 20% Savings."],
    faq: [{ q: "What is a good savings rate?", a: "Most experts recommend saving at least 15-20% of your gross income." }]
  },
  'emergency-fund-calculator': {
    intro: "An emergency fund is your financial safety net. This calculator helps you determine how much cash you should set aside to cover your living expenses in case of unexpected events like job loss.",
    howTo: ["Enter your core monthly expenses (rent, food, etc.).", "Choose how many months of coverage you want (typically 3 to 6).", "See the total target amount for your emergency fund."],
    formula: "Fund = Monthly Expenses * Target Months",
    example: "Monthly expenses of $3,000 for a 6-month safety net requires an $18,000 fund.",
    tips: ["Keep your emergency fund in a high-yield savings account so it stays accessible but still grows."],
    faq: [{ q: "Is 3 months enough?", a: "It depends on your job stability and number of dependents. 6 months is generally safer." }]
  },
  'home-equity-loan-calc': {
    intro: "A Home Equity Loan Calculator helps homeowners determine how much they can borrow against the value of their home. These fixed-rate loans (often called second mortgages) use your property as collateral, allowing you to access cash for renovations, debt consolidation, or other large expenses.",
    howTo: [
      "Enter the current estimated market value of your home.",
      "Input your remaining mortgage balance.",
      "Specify the lender's maximum Loan-to-Value (LTV) ratio (usually 80-85%).",
      "Enter the desired loan amount, interest rate, and term.",
      "Review the available equity and your projected monthly payment."
    ],
    formula: "Available Equity = (Home Value * Max LTV) - Current Mortgage. Monthly Payment is calculated using the standard amortization formula.",
    example: "If your home is worth $400,000 with a $200,000 mortgage and 80% LTV, you can borrow up to $120,000 ((400k * 0.8) - 200k).",
    tips: [
      "Improve your credit score before applying for the best interest rates.",
      "Remember that failing to pay a home equity loan can lead to foreclosure.",
      "Compare APRs, as some home equity loans have upfront closing costs."
    ],
    faq: [
      { q: "What is LTV?", a: "Loan-to-Value is the ratio of your total debt on the home compared to its market value." },
      { q: "Is a home equity loan interest tax-deductible?", a: "Only if the funds are used to buy, build, or substantially improve the home that secures the loan." }
    ]
  },
  'home-equity-loan-calculator': {
    intro: "A Home Equity Loan allows you to borrow against the value of your home. This calculator helps you estimate your monthly payments based on the loan amount and interest rate.",
    howTo: ["Enter the loan amount you wish to borrow.", "Input the interest rate offered by your lender.", "Enter the term of the loan in years.", "Review the estimated monthly payment."],
    formula: "Standard Amortization Formula.",
    example: "A $50,000 home equity loan at 7% for 10 years results in a monthly payment of ~$580.",
    tips: ["Your house is collateral, so failure to pay could result in foreclosure."],
    faq: [{ q: "How much equity can I borrow?", a: "Most lenders allow you to borrow up to 80-85% of your home's total value, including your primary mortgage." }]
  },
  'title-loan-calculator': {
    intro: "Title loans are short-term, high-interest loans where your vehicle title is used as collateral. Use this calculator to see the high cost of borrowing under these terms.",
    howTo: ["Enter the loan amount.", "Input the monthly interest rate (often very high).", "Enter the term (usually in months).", "See the total repayment amount."],
    formula: "Interest = Principal * MonthlyRate; Total = Principal + Interest",
    example: "A $1,000 loan at 25% monthly interest for 1 month costs $1,250 to repay.",
    tips: ["Title loans are extremely expensive and should only be used as a last resort."],
    faq: [{ q: "What happens if I can't pay?", a: "The lender can repossess your vehicle." }]
  },
  'personal-loan-calculator': {
    intro: "Estimate the monthly payments and total interest for a personal loan. Personal loans are often used for major purchases, medical bills, or credit card consolidation.",
    howTo: ["Enter the amount you plan to borrow.", "Input the annual interest rate.", "Enter the loan term in years.", "Review the monthly payment and total interest cost."],
    formula: "Standard Amortization Formula.",
    example: "A $10,000 loan at 10% for 3 years costs approx $322 per month.",
    tips: ["Check for origination fees, which are often deducted from the loan amount before you receive it."],
    faq: [{ q: "Is a personal loan better than a credit card?", a: "Usually yes, as they typically have lower interest rates and a fixed payoff date." }]
  },
  'small-business-loan-calc': {
    intro: "The Small Business Loan Calculator helps entrepreneurs estimate the cost of financing their business operations. Whether you're seeking a term loan, equipment financing, or a startup loan, this tool provides clarity on monthly payments and the total cost of capital.",
    howTo: [
      "Enter the total amount you wish to borrow for your business.",
      "Input the annual interest rate offered by the lender.",
      "Specify the loan term (usually in years).",
      "Add any origination fees or closing costs.",
      "Review the monthly obligation and total interest paid."
    ],
    formula: "Payment (M) = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ]. Total Cost = (M * n) + Fees.",
    example: "A $100,000 expansion loan at 8% for 5 years requires a $2,027.64 monthly payment. Total interest paid would be $21,658.",
    tips: [
      "Factor in the 'Return on Capital'—ensure the loan generates more revenue than it costs.",
      "Check if there are prepayment penalties that might prevent you from refinancing later.",
      "Keep your personal and business credit scores separate but healthy."
    ],
    faq: [
      { q: "What is an origination fee?", a: "A fee charged by the lender for processing the loan, typically 1% to 5% of the loan amount." },
      { q: "Can I use business revenue for payments?", a: "Most lenders will evaluate your Debt Service Coverage Ratio (DSCR) to ensure your revenue can cover the loan." }
    ]
  },
  'small-business-loan-calculator': {
    intro: "Plan your business growth with our Small Business Loan Calculator. Estimate the cost of capital for equipment, expansion, or inventory.",
    howTo: ["Enter the total business loan amount.", "Input the annual interest rate.", "Enter the repayment term in years.", "Review the monthly obligation."],
    formula: "Standard Amortization Formula.",
    example: "A $100,000 expansion loan at 8% for 5 years requires a ~$2,027 monthly payment.",
    tips: ["Consider the 'cost of waiting' vs the 'cost of borrowing' when making business decisions."],
    faq: [{ q: "What is an SBA loan?", a: "A loan partially guaranteed by the Small Business Administration, often with more favorable terms." }]
  },
  'apr-calculator': {
    intro: "The APR (Annual Percentage Rate) represents the true cost of borrowing by including both interest and upfront fees. Use this tool to compare loan offers more accurately.",
    howTo: ["Enter your base loan amount.", "Input the stated annual interest rate.", "Enter the loan term in years.", "Add all closing costs and fees to see the effective APR."],
    formula: "Iterative solving for the rate that equates net proceeds to the present value of payments.",
    example: "A $200,000 loan at 5% with $5,000 in fees results in an APR higher than 5% (approx 5.2%).",
    tips: ["Always compare APRs rather than simple interest rates when shopping for mortgages."],
    faq: [{ q: "Why is APR higher than the interest rate?", a: "Because it factors in prepaid costs like origination fees and points." }]
  },
  'effective-interest-rate': {
    intro: "The Effective Interest Rate (EAR) Calculator allows you to compare different financial products by accounting for the power of compounding. While the Nominal Rate (APR) tells you the base interest, the Effective Rate reflects the actual interest paid or earned after compounding periods are factored in.",
    howTo: [
      "Enter the nominal annual interest rate (e.g., 5%).",
      "Select the compounding frequency (daily, monthly, quarterly).",
      "Review the Effective Annual Rate (EAR).",
      "Compare the EAR with the EAR of other products to find the best deal."
    ],
    formula: "EAR = (1 + i/n)^n - 1, where i is the nominal rate and n is the number of compounding periods per year.",
    example: "A 10% nominal rate compounded monthly results in an effective rate of 10.47%. If compounded daily, it's 10.51%.",
    tips: [
      "When borrowing, look for the lowest Effective Rate.",
      "When saving or investing, look for the highest Effective Rate.",
      "Always check if a credit card compounds interest daily, as this raises the effective cost."
    ],
    faq: [
      { q: "What is the difference between APR and EAR?", a: "APR is the nominal rate that doesn't account for compounding, while EAR shows the true annual cost or return." },
      { q: "Does more frequent compounding always help?", a: "Yes, for savings. No, for loans. More frequent compounding increases the effective yield/cost." }
    ]
  },
  'effective-interest-rate-calculator': {
    intro: "The Effective Annual Rate (EAR) accounts for the effects of compounding during the year. It's the actual interest rate you pay or earn on an investment or loan.",
    howTo: ["Enter the nominal interest rate.", "Select or enter the number of compounding periods per year.", "View the actual effective annual percentage."],
    formula: "EAR = (1 + i/n)^n - 1",
    example: "A 10% nominal rate compounded monthly results in an effective rate of 10.47%.",
    tips: ["Credit cards often quote nominal rates but compound daily, leading to higher effective rates."],
    faq: [{ q: "What is nominal vs effective?", a: "Nominal is the stated rate; effective is what you actually pay/earn after compounding." }]
  },
  'capital-gains-tax-calc': {
    intro: "The Capital Gains Tax Calculator estimates the taxes you owe on the profit from selling an asset like stocks, cryptocurrency, or real estate. By accounting for your filing status, income level, and holding period, this tool helps you plan for the tax implications of your investments.",
    howTo: [
      "Enter the price you paid for the asset (Cost Basis).",
      "Input the price you sold it for (Sale Price).",
      "Add any purchase or selling fees/commissions.",
      "Select your holding period (Short-term if ≤ 1 year, Long-term if > 1 year).",
      "Enter your estimated annual income to determine your tax bracket.",
      "Review the estimated tax liability and net profit after tax."
    ],
    formula: "Capital Gain = Sale Price - Cost Basis - Fees. Tax Owed = Capital Gain * Applicable Tax Rate (0%, 15%, or 20% for long-term; ordinary income rates for short-term).",
    example: "If you bought $10,000 of stock and sold it for $15,000 after 2 years with a $50,000 income, your tax rate might be 15%. Tax owed would be $750 (15% of $5,000).",
    tips: [
      "Hold assets for more than a year to qualify for significantly lower long-term capital gains rates.",
      "Use 'Tax-Loss Harvesting' by selling underperforming assets to offset gains elsewhere.",
      "Remember that primary residences have specific exemptions (up to $250k/$500k in the US)."
    ],
    faq: [
      { q: "What is a capital loss?", a: "When you sell an asset for less than you paid, resulting in a loss that can often be used to reduce your taxable income." },
      { q: "Are crypto trades taxed?", a: "In many jurisdictions, yes. Trading one crypto for another or for cash is a taxable event." }
    ]
  },
  'capital-gains-tax-calculator': {
    intro: "Estimate your tax liability after selling a capital asset like stocks, bonds, or real estate. This calculator helps you plan for the net proceeds of your investment exit.",
    howTo: ["Enter your purchase price and selling price.", "Input the number of shares or units.", "Select your estimated capital gains tax rate.", "Review the gross profit and estimated tax due."],
    formula: "Tax = (Sell - Buy) * Units * Rate",
    example: "Selling 100 shares at a $50 gain per share at 15% tax results in $750 in tax owed.",
    tips: ["Hold assets for over a year to qualify for typically lower long-term capital gains rates."],
    faq: [{ q: "What is the wash-sale rule?", a: "A rule that prevents you from claiming a loss if you buy a 'substantially identical' security within 30 days." }]
  },
  'estate-tax-calculator': {
    intro: "Plan for the transfer of your wealth with our Estate Tax Calculator. It provides a high-level estimate of potential federal estate taxes for high-net-worth individuals.",
    howTo: ["Enter the total value of all your assets (estate).", "Review the estimated taxable amount after standard exemptions.", "See the projected tax liability."],
    formula: "Tax = (Estate - Exemption) * Rate",
    example: "An estate of $15 million in 2023 would have roughly $2.08M in taxable value after the $12.92M exclusion.",
    tips: ["Trusts and gifting strategies can significantly reduce future estate tax burdens."],
    faq: [{ q: "Is there a 'death tax'?", a: "This is a common political term for the Estate Tax." }]
  },
  'property-tax-calculator': {
    intro: "Property taxes are a significant cost of homeownership. Use this tool to estimate your annual and monthly tax obligations based on your home's value and local tax rates.",
    howTo: ["Enter the appraised value of your property.", "Input the local tax rate as a percentage or millage rate.", "Review your projected annual and monthly payments."],
    formula: "Tax = Property Value * (Rate / 100)",
    example: "A $400,000 home with a 1.2% tax rate costs $4,800 annually.",
    tips: ["Tax rates vary wildly by county and school district. Check your local assessor's office for exact figures."],
    faq: [{ q: "What is a millage rate?", a: "The amount of tax per $1,000 of property value (1 mill = 0.1%)." }]
  },
  'wealth-growth-projection': {
    intro: "The Wealth Growth Projection Calculator simulates the long-term growth of your net worth based on current assets, monthly savings, and expected investment returns. This tool uses compound interest modeling to visualize how small, consistent contributions can lead to significant wealth over time.",
    howTo: [
      "Enter your current starting capital or total investment assets.",
      "Input your expected annual rate of return (e.g., 7-10% for stocks).",
      "Specify your monthly contribution amount.",
      "Set the number of years you want to project.",
      "Add an estimated inflation rate to see 'real' purchasing power.",
      "Review the projected final balance."
    ],
    formula: "FV = P(1 + r)^t + C * [((1 + r)^t - 1) / r], where P is principal, C is contribution, r is rate per period, and t is time.",
    example: "Starting with $10,000 and adding $500 monthly at a 7% return for 20 years results in approximately $292,000.",
    tips: [
      "The 'Time' factor is your greatest ally in wealth building; start as early as possible.",
      "Be conservative with your expected returns—real-world markets fluctuate.",
      "Factor in fees and taxes which can significantly erode long-term growth."
    ],
    faq: [
      { q: "What is the 'Rule of 72'?", a: "A quick way to estimate how long it takes to double your money: divide 72 by the annual return rate." },
      { q: "Should I include my house in wealth growth?", a: "Generally, you should only include assets intended for growth. A primary home is use-value, though its equity does grow net worth." }
    ]
  },
  'wealth-growth-projection-calculator': {
    intro: "Visualize your financial future by projecting how your investments can grow over time. This tool accounts for initial capital, recurring contributions, and market returns.",
    howTo: ["Enter your starting balance.", "Input your monthly contribution amount.", "Enter the expected annual return rate.", "Review your total wealth after your chosen time horizon."],
    formula: "Future Value of an Annuity + Future Value of Principal.",
    example: "Starting with $10,000 and adding $500 monthly at 7% for 30 years results in over $600k.",
    tips: ["Consistency is key. Small monthly increases in contributions can lead to massive differences over decades."],
    faq: [{ q: "What rate should I use for stocks?", a: "The S&P 500 has historically returned about 10% annually before inflation." }]
  },
  'portfolio-diversification-score': {
    intro: "The Portfolio Diversification Score Calculator evaluates the health of your investment mix. Proper diversification helps reduce risk by ensuring that your assets aren't all correlated—meaning they don't all go up or down at the same time. This tool analyzes your split between stocks, bonds, and cash alternatives.",
    howTo: [
      "Enter the percentage of your portfolio in Stocks/Equities.",
      "Input the percentage in Bonds/Fixed Income.",
      "Enter the percentage in Cash or highly liquid assets.",
      "Add 'Other' assets like Real Estate or Commodities.",
      "Review your diversification score and suggested adjustments."
    ],
    formula: "The tool calculates entropy and risk-adjusted balance using pre-defined asset volatility weights.",
    example: "A portfolio with 90% in one stock has a low score. A 60/40 Stocks/Bonds split offers better risk mitigation and a higher diversification score.",
    tips: [
      "Don't just diversify across asset classes; diversify within them (e.g., across sectors and regions).",
      "Rebalance your portfolio annually to maintain your target diversification profile.",
      "Consider low-cost index funds which offer instant broad diversification."
    ],
    faq: [
      { q: "What is 'Diworsification'?", a: "Adding so many assets that you don't increase safety but do decrease potential returns." },
      { q: "How often should I rebalance?", a: "Typically once a year or when an asset class drifts more than 5% from its target weight." }
    ]
  },
  'portfolio-diversification-calculator': {
    intro: "Diversification is the 'only free lunch' in finance. Use this tool to check if your asset allocation is balanced according to standard investment models.",
    howTo: ["Enter the percentage of your portfolio in stocks, bonds, and cash.", "Review your diversification score.", "See how close you are to a balanced 60/40 model."],
    formula: "Weighted distance from a target 60/30/10 model.",
    example: "A portfolio with 95% stocks is considered low diversity for many conservative investors.",
    tips: ["Diversifying across different sectors and geographies is just as important as asset class diversification."],
    faq: [{ q: "Why hold bonds?", a: "Bonds generally provide stability and lower volatility when the stock market drops." }]
  },
  'risk-tolerance-quiz': {
    intro: "How much market volatility can you actually handle? Take this short quiz to find an investment profile that matches your psychological comfort and financial goals.",
    howTo: ["Answer the questions about your goals and reactions to market drops.", "Review your total score.", "See your recommended investment profile (Conservative, Moderate, or Aggressive)."],
    formula: "Summed score based on risk-positive answers.",
    example: "If you prioritize 'Preservation' and 'Sell All' during a crash, you have a Conservative profile.",
    tips: ["Be honest. It's better to find out your true risk tolerance now than during a market crash."],
    faq: [{ q: "Does risk tolerance change?", a: "Yes, it often decreases as you get closer to your goal or retirement age." }]
  }
};

// Aliases
CALCULATOR_CONTENT['digits-to-words'] = CALCULATOR_CONTENT['numbers-to-words-converter'];
CALCULATOR_CONTENT['significant-figures-counter'] = CALCULATOR_CONTENT['significant-figures-calculator'];
CALCULATOR_CONTENT['significant-figures-rounding'] = CALCULATOR_CONTENT['significant-figures-calculator'];
CALCULATOR_CONTENT['scientific-notation-converter'] = CALCULATOR_CONTENT['scientific-notation-calculator'];
CALCULATOR_CONTENT['standard-form-calculator'] = CALCULATOR_CONTENT['scientific-notation-calculator'];
CALCULATOR_CONTENT['number-and-word-to-standard-notation-calculator'] = CALCULATOR_CONTENT['standard-notation-calculator'];
CALCULATOR_CONTENT['ratio-to-percentage'] = CALCULATOR_CONTENT['ratio-to-percentage-calculator'];
CALCULATOR_CONTENT['decimal-to-percentage'] = CALCULATOR_CONTENT['decimal-to-percentage-calculator'];
CALCULATOR_CONTENT['tips-and-gratuity-calculator'] = CALCULATOR_CONTENT['tip-calculator'];
CALCULATOR_CONTENT['discount-calculator'] = CALCULATOR_CONTENT['sale-discount-calculator'];
CALCULATOR_CONTENT['radical-simplified'] = CALCULATOR_CONTENT['radical-simplifier-calculator'];
CALCULATOR_CONTENT['logarithmic-change-of-base'] = CALCULATOR_CONTENT['logarithmic-change-of-base-calculator'];
CALCULATOR_CONTENT['polynomial-factorization'] = CALCULATOR_CONTENT['polynomial-factorization-calculator'];
CALCULATOR_CONTENT['arithmetic-progression'] = CALCULATOR_CONTENT['arithmetic-progression-calculator'];
CALCULATOR_CONTENT['arithmetic-series-calculator'] = CALCULATOR_CONTENT['arithmetic-progression-calculator'];
CALCULATOR_CONTENT['geometric-progression'] = CALCULATOR_CONTENT['geometric-progression-calculator'];
CALCULATOR_CONTENT['geometric-series-calculator'] = CALCULATOR_CONTENT['geometric-progression-calculator'];
CALCULATOR_CONTENT['completing-the-square'] = CALCULATOR_CONTENT['completing-the-square-calculator'];
CALCULATOR_CONTENT['complete-the-square-calculator'] = CALCULATOR_CONTENT['completing-the-square-calculator'];
CALCULATOR_CONTENT['trigonometry-calculator-sin-cos-tan'] = CALCULATOR_CONTENT['trigonometry-calculator'];
CALCULATOR_CONTENT['area-of-a-hexagon-calculator'] = CALCULATOR_CONTENT['area-of-a-hexagon'];
CALCULATOR_CONTENT['area-of-a-pentagon-calculator'] = CALCULATOR_CONTENT['area-of-a-pentagon'];
CALCULATOR_CONTENT['volume-of-a-torus-calculator'] = CALCULATOR_CONTENT['volume-of-a-torus'];
CALCULATOR_CONTENT['wavelength-frequency'] = CALCULATOR_CONTENT['wavelength-frequency-calculator'];
CALCULATOR_CONTENT['snells-law-refraction'] = CALCULATOR_CONTENT['snells-law-calculator'];
CALCULATOR_CONTENT['refraction-calculator'] = CALCULATOR_CONTENT['snells-law-calculator'];
CALCULATOR_CONTENT['specific-heat-capacity'] = CALCULATOR_CONTENT['specific-heat-calculator'];
CALCULATOR_CONTENT['friction-coefficient'] = CALCULATOR_CONTENT['friction-calculator'];
CALCULATOR_CONTENT['hookes-law-spring-force'] = CALCULATOR_CONTENT['hookes-law-calculator'];
CALCULATOR_CONTENT['spring-force-calculator'] = CALCULATOR_CONTENT['hookes-law-calculator'];
CALCULATOR_CONTENT['mass-energy-equivalence-e-mc2'] = CALCULATOR_CONTENT['mass-energy-equivalence-calculator'];
CALCULATOR_CONTENT['e-mc2-calculator'] = CALCULATOR_CONTENT['mass-energy-equivalence-calculator'];
CALCULATOR_CONTENT['surface-area-of-a-cylinder-calculator'] = CALCULATOR_CONTENT['surface-area-of-a-cylinder'];
CALCULATOR_CONTENT['regular-polygon-area-calculator'] = CALCULATOR_CONTENT['regular-polygon-area'];
CALCULATOR_CONTENT['coordinate-geometry-solver-calculator'] = CALCULATOR_CONTENT['coordinate-geometry-solver'];
CALCULATOR_CONTENT['centripetal-force'] = CALCULATOR_CONTENT['centripetal-force-calculator'];

// Physics Aliases
CALCULATOR_CONTENT['wavelength-to-frequency-calculator'] = CALCULATOR_CONTENT['wavelength-frequency-calculator'];
CALCULATOR_CONTENT['frequency-to-wavelength-calculator'] = CALCULATOR_CONTENT['wavelength-frequency-calculator'];
CALCULATOR_CONTENT['wavelength-frequency'] = CALCULATOR_CONTENT['wavelength-frequency-calculator'];
CALCULATOR_CONTENT['refraction-calculator'] = CALCULATOR_CONTENT['snells-law-calculator'];
CALCULATOR_CONTENT['thermal-energy-calculator'] = CALCULATOR_CONTENT['heat-transfer-calculator'];
CALCULATOR_CONTENT['specific-heat-capacity-calculator'] = CALCULATOR_CONTENT['specific-heat-calculator'];
CALCULATOR_CONTENT['friction-coefficient-calculator'] = CALCULATOR_CONTENT['friction-calculator'];
CALCULATOR_CONTENT['spring-force-calculator'] = CALCULATOR_CONTENT['hookes-law-calculator'];
CALCULATOR_CONTENT['e-mc2-calculator'] = CALCULATOR_CONTENT['mass-energy-equivalence-calculator'];

// Finance Aliases
CALCULATOR_CONTENT['amortization-calculator'] = CALCULATOR_CONTENT['amortization-schedule-calculator'];
CALCULATOR_CONTENT['auto-loan-calculator'] = CALCULATOR_CONTENT['car-loan-payment-calculator'];
CALCULATOR_CONTENT['return-on-investment-calculator'] = CALCULATOR_CONTENT['roi-calculator'];
CALCULATOR_CONTENT['savings-calculator'] = CALCULATOR_CONTENT['savings-goal-calculator'];
CALCULATOR_CONTENT['cd-ladder-calculator'] = CALCULATOR_CONTENT['compound-interest-calculator'];
CALCULATOR_CONTENT['present-value'] = CALCULATOR_CONTENT['present-value-calculator'];
CALCULATOR_CONTENT['future-value'] = CALCULATOR_CONTENT['future-value-calculator'];
CALCULATOR_CONTENT['annuity-calculator'] = CALCULATOR_CONTENT['annuity-payout-calculator'];
CALCULATOR_CONTENT['lease-buy-calculator'] = CALCULATOR_CONTENT['lease-vs-buy-calculator'];

CALCULATOR_CONTENT['mortgage-points-calculator'] = {
  intro: 'The Mortgage Points Calculator helps you determine if paying discount points upfront to reduce your mortgage interest rate is a sound financial decision.',
  howTo: [
    'Enter the loan amount for your mortgage.',
    'Input the current market interest rate without points.',
    'Enter the number of points you are considering purchasing (1 point usually costs 1% of the loan amount).',
    'Specify the loan term in years.',
    'Review the break-even point and total savings over the life of the loan.'
  ],
  formula: 'Break-Even (Months) = Total Cost of Points / Monthly Interest Savings',
  example: 'For a $300,000 loan, 1 point costs $3,000 and reduces the rate by 0.25%, saving $45 monthly. The break-even point is approximately 67 months.',
  tips: [
    'Points are most beneficial if you plan to stay in the home for a long time.',
    'Consider your available cash for closing costs before buying points.',
    'Points are often tax-deductible; consult a tax professional.'
  ],
  faq: [
    { q: 'What is a mortgage point?', a: 'A point is an upfront fee paid to the lender in exchange for a lower interest rate, typically equal to 1% of the loan amount.' },
    { q: 'When should I not buy points?', a: 'If you plan to sell or refinance before the break-even point, buying points may not be worth it.' }
  ]
};

CALCULATOR_CONTENT['heloc-calculator'] = {
  intro: 'Calculate how much you can borrow with a Home Equity Line of Credit (HELOC) based on your home value and current mortgage balance.',
  howTo: [
    'Enter your home\'s current estimated market value.',
    'Input your outstanding mortgage balance.',
    'Select the maximum Loan-to-Value (LTV) ratio allowed by your lender (usually 80-85%).',
    'The calculator will show your available credit line.'
  ],
  formula: 'Available HELOC = (Home Value × Max LTV) - Mortgage Balance',
  example: 'A $500,000 home with a $300,000 mortgage and 80% LTV allows for a HELOC up to $100,000.',
  tips: [
    'HELOCs typically have variable interest rates.',
    'HELOCs use your home as collateral, so default can lead to foreclosure.',
    'Interest may be tax-deductible if used for home improvements.'
  ],
  faq: [
    { q: 'How does a HELOC differ from a home equity loan?', a: 'A HELOC works like a credit card where you draw what you need, while a home equity loan is a one-time lump sum.' },
    { q: 'What is a draw period?', a: 'The initial period (usually 10 years) during which you can borrow from the line of credit.' }
  ]
};

CALCULATOR_CONTENT['reverse-mortgage-calculator'] = {
  intro: 'Estimate the potential loan amount from a Home Equity Conversion Mortgage (HECM) or reverse mortgage based on age and home equity.',
  howTo: [
    'Enter the current value of your home.',
    'Enter the age of the youngest borrower (must be at least 62).',
    'Review the estimated principal limit or lump sum available.'
  ],
  formula: 'Principal Limit ≈ Home Value × Principal Limit Factor (based on age and interest rate)',
  example: 'A 70-year-old with a $400,000 home may be eligible for approximately $190,000 depending on rates.',
  tips: [
    'You must live in the home as your primary residence.',
    'You are still responsible for property taxes and insurance.',
    'The loan is typically repaid when the last borrower moves out or passes away.'
  ],
  faq: [
    { q: 'Do I still own my home?', a: 'Yes, you retain title to your home during a reverse mortgage.' },
    { q: 'Is the income taxable?', a: 'Reverse mortgage payments are generally considered loan proceeds and are not taxable as income.' }
  ]
};

CALCULATOR_CONTENT['payday-loan-calculator'] = {
  intro: 'Calculate the true Annual Percentage Rate (APR) of short-term, high-interest payday loans.',
  howTo: [
    'Enter the amount you are borrowing.',
    'Input the fee or interest charged for the loan (e.g., $15 per $100).',
    'Enter the number of days until the loan must be repaid.',
    'Analyze the resulting APR to understand the true cost of borrowing.'
  ],
  formula: 'APR = (Fee / Principal) × (365 / Days) × 100',
  example: 'A $300 loan with a $45 fee for 14 days has an APR of approximately 391%.',
  tips: [
    'Payday loans are extremely expensive compared to traditional credit.',
    'Consider alternatives like personal loans or credit card advances first.',
    'Avoid rolling over payday loans, as fees can accumulate rapidly.'
  ],
  faq: [
    { q: 'Why is the APR so high?', a: 'Payday loans are designed for very short terms, making the annual equivalent rate appear very high compared to long-term loans.' },
    { q: 'Are payday loans legal?', a: 'Legality and regulations vary significantly by state and country.' }
  ]
};

CALCULATOR_CONTENT['salary-to-hourly-wage'] = {
  intro: 'Convert your annual salary into its hourly wage equivalent to better understand your earning rate.',
  howTo: [
    'Enter your gross annual salary before taxes.',
    'Specify the number of hours you work per week.',
    'Adjust the weeks worked per year if needed (standard is 52).',
    'Review your hourly, daily, and weekly pay rates.'
  ],
  formula: 'Hourly Rate = Annual Salary / (Hours per Week × Weeks per Year)',
  example: 'An annual salary of $52,000 working 40 hours per week for 52 weeks equals exactly $25 per hour.',
  tips: [
    'Include bonuses or commissions in your gross salary for a more accurate rate.',
    'Consider your "real" hourly rate by including unpaid overtime.',
    'Use this to compare job offers or evaluate overtime pay.'
  ],
  faq: [
    { q: 'What is a typical work year?', a: 'A standard full-time work year is 2,080 hours (40 hours/week × 52 weeks).' },
    { q: 'Should I use 50 or 52 weeks?', a: 'Use 52 weeks if you receive paid vacation. Use 50 if you take 2 weeks of unpaid time.' }
  ]
};

CALCULATOR_CONTENT['hourly-to-annual-salary'] = {
  intro: 'Calculate your total annual income based on your hourly pay rate and work schedule.',
  howTo: [
    'Enter your hourly pay rate.',
    'Input the average number of hours you work each week.',
    'Specify the number of work weeks per year (standard is 52).',
    'Review your total projected annual, monthly, and weekly gross income.'
  ],
  formula: 'Annual Salary = Hourly Rate × Hours per Week × Weeks per Year',
  example: 'Working 40 hours per week at $30 per hour for 52 weeks results in a $62,400 annual salary.',
  tips: [
    'Don\'t forget to account for unpaid holidays if applicable.',
    'Calculate with and without overtime to see your earning potential range.',
    'This helps in budgeting and qualifying for loans.'
  ],
  faq: [
    { q: 'How do I calculate monthly income?', a: 'Divide your annual salary by 12.' },
    { q: 'Does this include taxes?', a: 'No, this calculates gross income before any deductions or taxes.' }
  ]
};

CALCULATOR_CONTENT['take-home-pay-calculator'] = {
  intro: 'Estimate your actual "take-home" pay after federal, state, and payroll taxes are deducted from your gross salary.',
  howTo: [
    'Enter your annual gross salary.',
    'The calculator applies estimated federal, FICA (Social Security/Medicare), and state tax rates.',
    'Review your estimated net annual, monthly, and weekly income.'
  ],
  formula: 'Net Pay = Gross Income - (Federal Tax + State Tax + FICA)',
  example: 'On a $60,000 salary, after roughly $11,000 in various taxes, your take-home pay is approximately $49,000 annually.',
  tips: [
    'This is a simplified estimate; actual deductions vary based on filing status and dependents.',
    'Remember to account for health insurance and 401k contributions which also reduce take-home pay.',
    'Tax brackets are progressive, meaning you pay higher rates on higher portions of your income.'
  ],
  faq: [
    { q: 'What is FICA?', a: 'FICA stands for Federal Insurance Contributions Act, which funds Social Security and Medicare.' },
    { q: 'Is this calculator 100% accurate?', a: 'No, it provides a general estimate. For exact payroll math, consult your pay stub or a tax professional.' }
  ]
};

CALCULATOR_CONTENT['freelance-tax-estimator'] = {
  intro: 'Estimate the total tax liability for self-employed individuals and freelancers, including self-employment and income taxes.',
  howTo: [
    'Enter your total gross freelance income for the year.',
    'Subtract your total business-related expenses.',
    'Review the estimated self-employment tax (social security/medicare) and income tax due.'
  ],
  formula: 'Total Tax Due = (Net Profit × Self-Employment Rate) + (Net Profit × Income Tax Rate)',
  example: 'If you earn $50,000 and have $10,000 in expenses, your net profit is $40,000. You might owe roughly $6,000 in SE tax and $4,800 in income tax.',
  tips: [
    'Freelancers are generally required to pay quarterly estimated taxes.',
    'Keep detailed records of all business expenses to reduce your taxable profit.',
    'Self-employment tax covers both the employer and employee portions of FICA.'
  ],
  faq: [
    { q: 'What is the self-employment tax rate?', a: 'As of 2023, the total SE tax rate is 15.3% on the first $160,200 of net profit.' },
    { q: 'Can I deduct half of my SE tax?', a: 'Yes, when filing your annual return, you can deduct 50% of the self-employment tax from your adjusted gross income.' }
  ]
};

CALCULATOR_CONTENT['expense-tracker'] = {
  intro: 'Track your monthly income and expenses to understand your savings rate and financial habits.',
  howTo: [
    'Enter your total gross monthly income.',
    'Input the sum of all your monthly expenses (rent, food, bills, etc.).',
    'The calculator will show your monthly savings and calculated savings rate.'
  ],
  formula: 'Savings Rate = ((Income - Expenses) / Income) * 100',
  example: 'With $5,000 income and $3,500 expenses, you save $1,500 monthly at a 30% savings rate.',
  tips: [
    'Aim for at least a 20% savings rate if possible (the 50/30/20 rule).',
    'Track your spending for a full month to get an accurate expense total.',
    'Automate your savings to reach your goals faster.'
  ],
  faq: [
    { q: 'What is a good savings rate?', a: 'While it varies, many financial experts recommend saving 15-20% of your gross income.' },
    { q: 'How can I reduce my expenses?', a: 'Start with large fixed costs like rent or insurance, then look at discretionary spending like dining out.' }
  ]
};

CALCULATOR_CONTENT['cost-of-living-calculator'] = {
  intro: 'Compare the cost of living between two cities to determine how much you need to earn to maintain your current lifestyle.',
  howTo: [
    'Enter your current annual salary.',
    'Input the cost of living index for your current city (usually use 100 as base).',
    'Input the index for the new city you are considering.',
    'Review the required salary in the new city.'
  ],
  formula: 'Required Salary = (Current Salary / Current Index) * New Index',
  example: 'If moving from a city with index 100 to one with 120, a $100,000 lifestyle requires $120,000 in the new city.',
  tips: [
    'Cost of living includes housing, groceries, utilities, and taxes.',
    'Housing is usually the largest factor in index differences.',
    'Consider local tax rates as they might not be fully reflected in standard indices.'
  ],
  faq: [
    { q: 'Where can I find city indices?', a: 'Websites like Numbeo or C2ER provide comprehensive cost of living indices.' },
    { q: 'Does this include remote work benefits?', a: 'No, this compares the relative purchasing power of a fixed salary between locations.' }
  ]
};

CALCULATOR_CONTENT['rent-vs-buy-calculator'] = {
  intro: 'Compare the long-term costs of renting versus buying a home to see which option is financially better for you.',
  howTo: [
    'Enter the purchase price of the home.',
    'Input your current monthly rent.',
    'Specify how many years you plan to stay in the home.',
    'Review the total cost of renting vs the potential profit/equity from buying.'
  ],
  formula: 'Comparison = (Total Rent + Renter Insurance) vs (Mortgage Interest + Property Tax + Maintenance - Appreciation)',
  example: 'Over 10 years, renting a $2,000 apartment might cost $280k, while buying a $400k home might cost $350k but gain $150k in equity.',
  tips: [
    'Buying is generally better if you plan to stay more than 5-7 years.',
    'Renting offers more flexibility and eliminates maintenance costs.',
    'Consider the opportunity cost of your down payment (what it could earn in the stock market).'
  ],
  faq: [
    { q: 'What is the "5% rule"?', a: 'A rule of thumb suggesting that if 5% of the home price is less than your annual rent, buying might be better.' },
    { q: 'Is rent "throwing money away"?', a: 'Not necessarily. Rent buys you a place to live and flexibility without the risks of ownership.' }
  ]
};

CALCULATOR_CONTENT['social-security-calculator'] = {
  intro: 'Estimate your future Social Security benefits based on your current earnings and planned retirement age.',
  howTo: [
    'Enter your current annual salary.',
    'Select your planned retirement age (62 to 70).',
    'Input your current age to calculate the time remaining until retirement.',
    'Review your estimated monthly and annual benefits.'
  ],
  formula: 'Approximate logic using Social Security "Bend Points" and age adjustment factors.',
  example: 'A 40-year-old earning $75,000 planning to retire at 67 might expect roughly $2,400 monthly in today\'s dollars.',
  tips: [
    'Delaying retirement from 67 to 70 can increase your benefit by up to 24%.',
    'Benefits are based on your 35 highest-earning years.',
    'Check your official SSA statement for the most accurate projection.'
  ],
  faq: [
    { q: 'What is the earliest I can claim?', a: 'You can claim as early as age 62, but your benefit will be permanently reduced.' },
    { q: 'Is Social Security taxable?', a: 'Depending on your total income, up to 85% of your benefits may be subject to federal income tax.' }
  ]
};

CALCULATOR_CONTENT['inheritance-tax-calculator'] = {
  intro: 'Calculate potential inheritance taxes due on an estate or gift received from a deceased person.',
  howTo: [
    'Enter the total value of the inheritance.',
    'The calculator applies a simplified tax model (often 18% above exemption).',
    'Review the estimated tax due and the net amount you will receive.'
  ],
  formula: 'Tax Due = Max(0, Inheritance - Exemption) * Tax Rate',
  example: 'An inheritance of $250,000 with a $100,000 exemption at 18% would owe $27,000 in tax.',
  tips: [
    'Inheritance tax is separate from estate tax (which is paid by the estate itself).',
    'Spouses are often exempt from inheritance taxes.',
    'Consult a tax professional as laws vary significantly by state and country.'
  ],
  faq: [
    { q: 'Does every state have inheritance tax?', a: 'No, most US states do not have an inheritance tax; only a few still do (e.g., PA, NJ, KY).' },
    { q: 'What is the "stepped-up basis"?', a: 'A tax rule that resets the cost basis of inherited assets to their market value at the time of death.' }
  ]
};

CALCULATOR_CONTENT['gift-tax-calculator'] = {
  intro: 'Determine if you owe federal gift tax on large transfers of property or money to others.',
  howTo: [
    'Enter the total value of the gift.',
    'Input the annual exclusion amount ($17,000 for 2023).',
    'Review the taxable portion of the gift and estimated tax due.'
  ],
  formula: 'Taxable Gift = Max(0, Gift Amount - Annual Exclusion)',
  example: 'Gifting $25,000 when the exclusion is $17,000 creates a $8,000 taxable gift.',
  tips: [
    'You can give up to the exclusion amount to as many people as you want each year without tax.',
    'Taxable gifts count against your lifetime estate tax exemption.',
    'Gifts to spouses or for medical/educational expenses are often exempt.'
  ],
  faq: [
    { q: 'Who pays the gift tax?', a: 'The donor (the person giving the gift) is responsible for paying any tax due.' },
    { q: 'Do I have to report every gift?', a: 'Only gifts exceeding the annual exclusion amount need to be reported to the IRS on Form 709.' }
  ]
};

CALCULATOR_CONTENT['luxury-tax-calculator'] = {
  intro: 'Calculate the additional tax due on high-value luxury items like cars, jewelry, or electronics.',
  howTo: [
    'Enter the purchase price of the item.',
    'Input the luxury tax threshold (the price above which the tax starts).',
    'Specify the luxury tax rate percentage.',
    'Review the total price including the luxury tax.'
  ],
  formula: 'Luxury Tax = Max(0, Price - Threshold) * Luxury Tax Rate',
  example: 'A $150,000 car with a $100,000 threshold and 10% tax would have a $5,000 luxury tax.',
  tips: [
    'Luxury taxes are often used to discourage high-end consumption or redistribution.',
    'Some regions apply luxury taxes to specific categories like high-emission vehicles.',
    'Always verify if local sales tax is applied before or after the luxury tax.'
  ],
  faq: [
    { q: 'Is there a federal luxury tax in the US?', a: 'The federal luxury tax on boats, planes, and jewelry was repealed in the 1990s.' },
    { q: 'How does it differ from a VAT?', a: 'Luxury taxes are specific to high-priced goods, while VAT is a broad consumption tax.' }
  ]
};

CALCULATOR_CONTENT['black-scholes-option-pricing'] = CALCULATOR_CONTENT['black-scholes-option-calculator'];
CALCULATOR_CONTENT['cryptocurrency-profit-calc'] = CALCULATOR_CONTENT['cryptocurrency-profit-calculator'];
CALCULATOR_CONTENT['budget-planner'] = CALCULATOR_CONTENT['budget-planner-calculator'];
CALCULATOR_CONTENT['small-business-loan-calc'] = CALCULATOR_CONTENT['small-business-loan-calculator'];
CALCULATOR_CONTENT['home-equity-loan-calc'] = CALCULATOR_CONTENT['home-equity-loan-calculator'];
CALCULATOR_CONTENT['effective-interest-rate'] = CALCULATOR_CONTENT['effective-interest-rate-calculator'];
CALCULATOR_CONTENT['capital-gains-tax-calc'] = CALCULATOR_CONTENT['capital-gains-tax-calculator'];
CALCULATOR_CONTENT['wealth-growth-projection'] = CALCULATOR_CONTENT['wealth-growth-projection-calculator'];
CALCULATOR_CONTENT['portfolio-diversification-score'] = CALCULATOR_CONTENT['portfolio-diversification-calculator'];
CALCULATOR_CONTENT['cost-of-living-comparison'] = CALCULATOR_CONTENT['cost-of-living-calculator'];
CALCULATOR_CONTENT['social-security-estimator'] = CALCULATOR_CONTENT['social-security-calculator'];
CALCULATOR_CONTENT['inheritance-tax-calc'] = CALCULATOR_CONTENT['inheritance-tax-calculator'];
