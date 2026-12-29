// Every survey question lives here, taken from the study's Google Form.
// Codes (the short names) are what gets saved, so change wording freely but do not
// change a code once answers exist. firestore.rules checks the same codes and counts.
(function () {
  const agree6 = ['Strongly disagree', 'Disagree', 'Weakly disagree', 'Weakly agree', 'Agree', 'Strongly agree'];
  const agree5 = ['Strongly disagree', 'Disagree', 'Neither agree nor disagree', 'Agree', 'Strongly agree'];
  const often4 = ['Never/Rarely', 'Sometimes', 'Often', 'Usually/Always'];
  const SURVEY = {
    version: 'form-1',
    studyTarget: 428,
    // Set to true once the college name, contact details and ethics approval number
    // on the pages are real. The survey cannot be opened before that.
    approved: false,
    // Adds "How often is a phone in use while you eat?", which is not in the Google Form.
    askMealPhone: true,
    // Who filled in the survey: 'optional', 'required' or 'none'.
    // Details are saved apart from the answers, under the same code.
    // If you change this, check the consent text in src/app_pages.py too.
    contact: 'optional',
    questions: {
      group: { step: 'about', title: 'Which group fits you best?', hint: 'Pick the one that shapes most of your meals.', options: [
        ['medical', 'Undergraduate medical student'], ['student', 'Other student'], ['working', 'Working adult'],
        ['carer', 'Parent or carer at home'], ['older', 'Retired or older adult'], ['other', 'Something else']] },
      age: { step: 'about', title: 'Age (in years)', number: [18, 110] },
      gender: { step: 'about', title: 'Gender', options: [['male', 'Male'], ['female', 'Female'], ['other', 'Other']] },
      year: { step: 'about', only: 'medical', title: 'Year of study', options: [['1', '1st year'], ['2', '2nd year'], ['3', '3rd year'], ['4', '4th year']] },
      residence: { step: 'about', only: 'medical', title: 'Residence status', options: [['hosteler', 'Hosteler'], ['day_scholar', 'Day scholar']] },
      mealPhone: { step: 'phone', title: 'How often is a phone in use while you eat?', options: [
        ['never', 'Never'], ['some', 'Some meals'], ['half', 'About half'], ['most', 'Most meals'], ['every', 'Every meal']] }
    },
    // These decide who can take part. The answers are never saved.
    checks: [
      { id: 'medication', title: 'Are you using any medications which affect your eating habits?', pass: 'no' },
      { id: 'disorder', title: 'Were you diagnosed with any sort of eating disorder (like anorexia, bulimia or BED)?', pass: 'no' },
      { id: 'smartphone', title: 'Do you own a smartphone?', pass: 'yes' }
    ],
    // Answers are saved as numbers: 1 for the first choice, 2 for the second, and so on.
    scales: [
      { id: 'sas', step: 'phone', name: 'You and your smartphone', about: 'Smartphone Addiction Scale, short version', answers: agree6, items: [
        'I miss work that I planned, due to smartphone use',
        'I have a hard time concentrating in class, while doing assignments, or while working, due to smartphone use',
        'I feel pain in my wrists or at the back of my neck while using a smartphone',
        'I wouldn’t be able to stand not having a smartphone',
        'I feel impatient and fretful when I am not holding my smartphone',
        'I have my smartphone on my mind even when I am not using it',
        'I would never give up using my smartphone even if my daily life were greatly affected by it',
        'I constantly check my smartphone so as not to miss conversations between other people on Twitter, Facebook, Snapchat, Instagram, TikTok, or other social media',
        'I use my smartphone longer than I intend',
        'People around me tell me that I use my smartphone too much'],
      short: ['Miss planned work', 'Hard to concentrate', 'Wrist or neck pain', 'Could not stand being without it', 'Impatient without it',
        'On my mind when not using it', 'Would never give it up', 'Constantly check social media', 'Use it longer than I intend', 'Others say I use it too much'] },
      { id: 'aebq', step: 'appetite', name: 'Fullness and eating speed', about: 'Adult Eating Behaviour Questionnaire', answers: agree5, items: [
        'I cannot eat a meal if I had food just before',
        'I get full up easily',
        'I often get full before my meal is finished',
        'I often finish my meals quickly',
        'I eat slowly',
        'I am often last at finishing my meal',
        'I eat more and more slowly while eating my meal'] },
      { id: 'meq', step: 'mindful', name: 'Noticing your food', about: 'Mindful Eating Questionnaire', answers: often4, items: [
        'I notice when there are subtle flavors in the food I eat',
        'When eating a pleasant meal, I notice if it makes me feel relaxed',
        'I appreciate the way the food looks in my plate',
        'I notice when foods and drinks are too sweet',
        'Before I eat I take a moment to appreciate the colors and smells of my food',
        'I taste every bit of the food I eat',
        'I notice when the foods I eat affect my emotional state',
        'I think about things I need to do while eating',
        'I eat so quickly that I don’t taste what I am eating',
        'My thoughts tend to wander when I am eating'] }
    ],
    // How answers become scores. "items" counts from 1; "flip" marks items scored in reverse.
    // SAS-SV cut-offs: Kwon et al., 2013 (31 for men, 33 for women), developed with adolescents.
    // The form has 3 of the 4 AEBQ satiety items, so that score is not the standard subscale.
    scores: {
      phone: { scale: 'sas', total: true, items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], cutoff: { male: 31, female: 33 } },
      fullness: { scale: 'aebq', items: [1, 2, 3] },
      slowness: { scale: 'aebq', items: [4, 5, 6, 7], flip: [4] },
      awareness: { scale: 'meq', items: [1, 2, 3, 4, 5, 6, 7] },
      focus: { scale: 'meq', items: [8, 9, 10], flip: [8, 9, 10] }
    }
  };
  if (!SURVEY.askMealPhone) delete SURVEY.questions.mealPhone;
  if (typeof module !== 'undefined') module.exports = SURVEY; else window.SURVEY = SURVEY;
})();
