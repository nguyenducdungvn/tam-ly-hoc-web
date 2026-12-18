// Gộp dữ liệu Học phần 2 (câu hỏi, thẻ) từ các tệp chia theo chủ đề 1–3 và 4–6. Giữ nguyên id của câu và thẻ.
import { questions as q13 } from './cau-hoi-1-3';
import { questions as q46 } from './cau-hoi-4-6';
import { cards as c13 } from './the-1-3';
import { cards as c46 } from './the-4-6';

export type { Question } from './cau-hoi-1-3';
export type { Card } from './the-1-3';
export const questions = [...q13, ...q46];
export const cards = [...c13, ...c46];
