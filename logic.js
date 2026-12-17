/* A deterministic teaching model. No network calls or stored state. */
(function (root) {
  "use strict";
  const examples = {
    bakery: {
      title: "Bakery", loss: 20, errors: 5, seconds: 12,
      problem: "Two customers share a name. The boxes look alike. Staff can still match the pickup number to the box before handing it over.",
      alt: "A cake box and a customer's matching pickup ticket.",
      unit: "Wrong handoffs", noun: "mix-up",
      call: "Match the number at pickup.",
      trial: "Replay the same 200 pickups with and without the number check. Include two people with the same name. Compare with completed orders. Stop if new mix-ups appear or the time saved does not cover checking."
    },
    costumes: {
      title: "Costume hire", loss: 12, errors: 8, seconds: 9,
      problem: "Staff already check every outfit at pickup. Accessories disappear at return, just before the costume goes back on the rack.",
      alt: "A jacket and bow tie on a hanger with a return tag.",
      unit: "Incomplete returns", noun: "missing item",
      call: "Move the check to returns.",
      trial: "Keep the pickup check. Compare the usual return with a two-item kit list on the same staged returns. Include a valid substitute. Have the next fitter inspect the kit. Stop if complete kits are refused or fitting time rises overall."
    },
    plants: {
      title: "Plant shop", loss: 10, errors: 9, seconds: 6,
      problem: "Every label matches. Plants arrive wilted after warm delivery runs. A second label check would catch the wrong kind of error.",
      alt: "A wilted potted plant with a correctly matched delivery label.",
      unit: "Wilted arrivals", noun: "wilted arrival",
      call: "Keep the label check as it is.",
      trial: "Compare arrival condition on matched routes with different heat exposure. Keep watering and plant variety comparable. If wilting is unrelated to exposure, drop the heat hypothesis. Revisit label checks only if mix-ups appear."
    }
  };
  const sources = {
    matched:"Staff matched each print to its order slip before sealing the sleeve. Wrong orders fell from 12 to 3 per 200 comparable orders.",
    unclear:"Reported mix-ups fell from 12 to 3 per 200 orders. The shop also replaced a short returns form with a longer one."
  };
  function decision(name, evidence, errors, seconds) {
    if (!Object.hasOwn(examples, name) || !Object.hasOwn(sources,evidence) ||
        !Number.isInteger(errors) || errors < 0 || errors > 20 ||
        !Number.isInteger(seconds) || seconds < 0 || seconds > 60 || seconds % 3)
      throw new RangeError("Check the example, evidence and slider limits.");
    const x = examples[name];
    const cost = 200 * seconds / 60;
    const ceiling = errors * x.loss;
    const minimum = Math.floor(cost / x.loss) + 1;
    const report = (kind, tag, title, reason, trial, show = true) =>
      ({kind,tag,title,reason,trial,show,cost,ceiling,minimum});
    if (evidence === "unclear")
      return report("verify","Check the evidence","Did mistakes fall, or just reports?",
        "The new form could have made errors harder to report. The original result is uncertain, whatever the next team spends.",
        "Compare dispatch records with an independent sample of delivered prints before and after the change. Check abandoned reports too. Only revisit the transfer if real mix-ups fell for comparable orders.",false);
    if (!errors)
      return report("keep","Leave it alone","There is no measured gap.",
        "No relevant failures were observed in this example. A free check still needs a reason to exist.",
        "Keep the current process. Revisit only if an independent review reveals missed failures or a new requirement.");
    if (name === "plants")
      return report("other","Different cause",x.call,
        "Matching two numbers does not change the temperature inside a delivery van. More wilting cannot make this check useful.",x.trial,false);
    if (cost >= ceiling)
      return report("keep","Too much effort","Skip this extra check.",
        cost === ceiling ? "Even preventing every failure would only break even on staff time." :
        "Even a perfect check would take more staff time than it could recover.",
        "Keep the existing handoff. Look for a faster check built into a step people already take. Time it before retrying the comparison.");
    return report(name === "costumes" ? "adapt" : "test",name === "costumes" ? "Adapt the idea" : "Worth testing",x.call,
      "The check must prevent at least " + minimum + " of " + errors + " " + x.noun + (errors === 1 ? "" : "s") +
      " to save time. How many it will prevent is unknown.",x.trial);
  }
  const api = {examples, sources, decision};
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Yokoten = api;
})(globalThis);
