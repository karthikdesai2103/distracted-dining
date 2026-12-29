// Every survey question lives here. Codes (the short names) are what gets saved,
// so change the wording freely but do not change a code once answers exist.
(function () {
  const SURVEY = {
    version: 'draft-1',
    studyTarget: 428,
    // Who filled in the survey: 'optional', 'required' or 'none'.
    // Details are saved apart from the answers, under the same code.
    // If you change this, check the consent text in src/app_pages.py too.
    contact: 'optional',
    questions: {
      group: { step: 'about', title: 'Which group fits you best?', hint: 'Pick the one that shapes most of your meals.', options: [
        ['medical', 'Undergraduate medical student'], ['student', 'Other student'], ['working', 'Working adult'],
        ['carer', 'Parent or carer at home'], ['older', 'Retired or older adult'], ['other', 'Something else']] },
      age: { step: 'about', title: 'How old are you?', options: [
        ['18_24', '18 to 24'], ['25_39', '25 to 39'], ['40_59', '40 to 59'], ['60_up', '60 or over']] },
      company: { step: 'about', title: 'Who do you usually eat with?', options: [
        ['alone', 'Alone'], ['family', 'Family'], ['friends', 'Friends or colleagues'], ['varies', 'It varies']] },
      phone: { step: 'about', title: 'Do you own and regularly use a smartphone?', options: [['yes', 'Yes'], ['no', 'No']] },
      health: { step: 'about', multi: true, title: 'Do any of these apply to you now?', hint: 'They can change appetite, so we analyse these answers separately. Choose all that apply.', options: [
        ['eating_disorder', 'An eating disorder diagnosis'], ['medicine', 'Medicine that affects appetite, swallowing or digestion'],
        ['fasting', 'Fasting at the moment'], ['none', 'None of these', true], ['no_answer', 'Prefer not to say', true]] },
      often: { step: 'meals', title: 'How often is a phone in use while you eat?', options: [
        ['never', 'Never'], ['some', 'Some meals'], ['half', 'About half'], ['most', 'Most meals'], ['every', 'Every meal']] },
      uses: { step: 'meals', multi: true, title: 'What do you mostly do on it?', hint: 'Choose all that apply.', options: [
        ['video', 'Watching videos'], ['social', 'Social media'], ['messages', 'Messages or calls'], ['work', 'Work or study'],
        ['reading', 'Reading or news'], ['not_used', 'I do not use it', true]] },
      length: { step: 'meals', title: 'How long does your main meal take?', options: [
        ['under_10', 'Under 10 minutes'], ['10_20', '10 to 20 minutes'], ['21_30', '21 to 30 minutes'], ['over_30', 'Over 30 minutes']] },
      fullness: { step: 'meals', title: 'Do you notice when you start to feel full?', options: [
        ['rarely', 'Rarely'], ['sometimes', 'Sometimes'], ['often', 'Often'], ['always', 'Almost always']] }
    },
    // Add each statement as ['sas_1', 'The statement'] and each answer as [1, 'Strongly disagree'].
    // The survey cannot be opened while any of these lists is empty.
    scales: [
      { id: 'sas', name: 'Smartphone use', about: 'Smartphone Addiction Scale, short version', items: [], answers: [] },
      { id: 'aebq', name: 'Appetite and eating speed', about: 'Adult Eating Behaviour Questionnaire', items: [], answers: [] },
      { id: 'meq', name: 'Mindful eating', about: 'Mindful Eating Questionnaire', items: [], answers: [] }
    ]
  };
  SURVEY.ready = () => SURVEY.scales.every(s => s.items.length && s.answers.length);
  if (typeof module !== 'undefined') module.exports = SURVEY; else window.SURVEY = SURVEY;
})();
