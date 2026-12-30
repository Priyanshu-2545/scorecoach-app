# Demo assumptions
These are invented rules. Never infer CIBIL accuracy, eligibility or a rate change. Self-reported inputs are independent and can be inconsistent. Open with the stretched example. Reset zeroes inputs and switches. Only explicit saves persist the current index and local time, newest six. Delete clears history and resets fields. Language is session state.

|Factor|Weight|Health before rounding and clamping to 0–100|
|---|---:|---|
|Payment|35|100 less 25 per missed payment in 12 months and 50 if overdue|
|Utilisation|30|60 for no positive limit, otherwise 100 less 1.4 per percentage point over 30|
|Age|15|20 plus 16 per year|
|Mix|10|100 both types, 60 one, 30 neither|
|Enquiries|10|100 less 25 per enquiry beyond one in six months|

Round the weighted mean after rounding each health. For priority, lost points equal weight times (100 minus health) divided by 100. Overdue gets 100 Medium. Missed payments trigger autopay with payment loss Easy. Above 30% suggest the ceiling of balance minus 30% of limit with utilisation loss Medium. No positive limit means no pay action. Above one enquiry use enquiry loss Easy. Under three years use age loss Slow. Unchecked report gets 6 Easy. Divide by Easy 1, Medium 1.5 or Slow 3 and take three descending with ties in rule order. Priority gains are ranking heuristics.

Previews independently cap balance at 30%, set enquiries to zero or remove missed and overdue flags. No aging simulation. Loan rates are annual percentages with monthly payments and fixed principal and term. No fees or prepayments. Zero rate divides principal by months. Nonpositive term or principal gives zero. Multiply unrounded EMI difference by months and round rupees for display. Negative savings mean higher cost.

UI accepts 0 through 999999999999, whole counts and loan years, hundredths for money, rates and credit age. These are technical bounds. Sample fixtures are invented.
