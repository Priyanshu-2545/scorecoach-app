# Red, green, refactor
The engine suite ran against placeholder implementations first. The initial node:test run reported seven failed groups including “not ok 1 - weighted sample”. The stub returned zero. Implementing clamped factors [75,41,52,60,50] and rounding their weighted sum gave 57. The rerun reported “ok 1 - weighted sample” and seven passes. Shared helpers keep rounding and priority calculations consistent.

Seed and storage tests initially failed compilation because their modules were missing. The working modules made those checks green. For changes, add a failing boundary assertion first, implement the smallest fix, rerun, then simplify with tests green.

A later regression test used a ₹3.80 limit and ₹2.14 balance. Floating-point subtraction made ceil return 2 instead of 1. Integer arithmetic in tenths of a paisa fixed the boundary. The same test checks no pay action at ₹1.14.
