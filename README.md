# Yokoten · Turn one success into many opportunities

Find a useful second application for something that worked. Identify the part worth carrying over, the step it would change and a reason to stop before you roll it out.

[Try the interactive demo](https://jtcorthorn.github.io/yokoten/) · [Download the v1.0.0 kit](https://github.com/jtcorthorn/yokoten/archive/refs/tags/v1.0.0.zip) · [Take the worksheet](WORKSHEET.md) · [Assistant instructions](skill/yokoten/SKILL.md)

## Your first minute

Open the [demo](https://jtcorthorn.github.io/yokoten/) or extract the ZIP and open `index.html` in a modern browser. No account, build step or API key is required.

1. Start with **Bakery**. A 12-second check across 200 pickups takes 40 minutes. Five mistakes cost 100 minutes at most. Preventing two just breaks even. The proposed test must prevent at least three to save time.
2. Set the check to **30 seconds**. The recommendation changes because even preventing all five errors would only break even.
3. Choose **Costume hire**. The check belongs at return, where accessories go missing. Try **Plant shop** to see a failed analogy.
4. Change the evidence to **The reporting form changed**. The first decision now concerns measurement. Choose **Reset example** to restore the starting point.

All organizations, outcomes and estimates in the demo are fictional. The demo evaluates explicit rules in your browser. It does not call a model, upload notes, store them in a database or predict your savings. The hosted site makes ordinary page requests to GitHub Pages. The extracted page also works offline.

## Use it with an assistant

Paste the following prompt into your assistant of choice. Use only information appropriate for that service.

```text
Apply Yokoten. We observed [change versus a comparable baseline].
A different team currently [practice and constraint].
Challenge the original result. Explain why the change could work.
Name one useful transfer, one tempting mistake and a smaller alternative.
Compare with the current method using the same inputs. Check for harm.
Recommend one next step and a stopping rule. Take no external action.
```

For more detail, supply the [full instruction file](skill/yokoten/SKILL.md) as context. If your assistant supports local skills, review and load just the `skill/yokoten` directory through its normal skill workflow. Its name is `yokoten`. Where explicit skill names are supported, try `$yokoten` followed by a short case. An assistant is optional. The [worksheet](WORKSHEET.md) supports a conversation with a colleague.

## Change the examples

Edit the `examples` object in [logic.js](logic.js) to change a repair time, work step or illustrated scenario. Each example uses 200 handoffs. The minimum number of failures to prevent is the first whole number **above** checking minutes divided by minutes per failure. When data collection or the cause changes, the calculator sets the time comparison aside. Consider other constraints such as consent, service quality, switching costs and obligations separately.

## Check a clean download

Run these commands from the extracted folder. They require Node.js 18+ and Python 3.10+ with no additional packages. Neither command connects to a service.

```sh
node tests/logic.test.js
python -B tests/check_kit.py
```

Expect 2,646 combinations, edge cases and the kit checks to pass. Try a negative test in a disposable copy by renaming `print.svg`. The kit check must fail and identify the missing drawing. Restore the filename and run the command again. For a manual check, use Tab and arrow keys, turn on reduced motion, and repeat the bakery exercise on a narrow screen. Try copying without clipboard access. The prompt should be selected for manual copying.

## Background and license

The name comes from the practice of sharing and adapting knowledge across teams. See the Lean Enterprise Institute’s [introduction to yokoten](https://www.lean.org/the-lean-post/articles/yokoten-capturing-and-sharing-best-practices/). The six prompts, examples, drawings, software and worksheet in this kit are an independent interpretation. No endorsement is implied. The demo uses system fonts.

[MIT license](LICENSE) · [More projects by JT Corthorn](https://jtcorthorn.github.io/)
