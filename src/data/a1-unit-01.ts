export type Question = {
  prompt: string;
  hint: string;
  options: string[];
  answer: string;
};

export const QUESTIONS: Question[] = [
  {
    prompt: "Apple",
    hint: "معنی درست کلمه را انتخاب کن",
    options: ["موز", "سیب", "پرتقال", "انگور"],
    answer: "سیب",
  },
  {
    prompt: "Hello",
    hint: "این کلمه در فارسی چه معنی‌ای دارد؟",
    options: ["خداحافظ", "متشکرم", "سلام", "لطفاً"],
    answer: "سلام",
  },
  {
    prompt: "Book",
    hint: "معنی درست کلمه را انتخاب کن",
    options: ["دفتر", "مداد", "کتاب", "کیف"],
    answer: "کتاب",
  },
];
