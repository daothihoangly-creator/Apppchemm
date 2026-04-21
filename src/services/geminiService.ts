import { GoogleGenAI } from '@google/genai';
import { chemistryData } from '../data/chemistryData';
import { Message } from '../components/Chatbot';

const MODELS_FALLBACK = [
  'gemini-3-flash-preview',
  'gemini-3-pro-preview',
  'gemini-2.5-flash'
];

function getAIClient() {
  const apiKey = localStorage.getItem('GEMINI_API_KEY');
  if (!apiKey) throw new Error('API Key is missing');
  return new GoogleGenAI({ apiKey });
}

async function generateContentWithFallback(contents: any[]): Promise<string> {
  const ai = getAIClient();
  let currentModel = localStorage.getItem('GEMINI_MODEL') || 'gemini-3-flash-preview';
  
  const fallbackSequence = [
    currentModel,
    ...MODELS_FALLBACK.filter(m => m !== currentModel)
  ];

  let lastError: any = null;

  for (const model of fallbackSequence) {
    try {
      const response = await ai.models.generateContent({
        model: model,
        contents: contents,
      });
      return response.text || "";
    } catch (error: any) {
      console.warn(`Model ${model} failed:`, error);
      lastError = error;
    }
  }

  // If all failed
  if (lastError && lastError.status === 429) {
     throw new Error("429 RESOURCE_EXHAUSTED");
  }
  throw lastError || new Error("Unknown error");
}

export async function askChemistryQuestion(history: Message[], contextTopicId?: string): Promise<string> {
  try {
    let systemInstruction = "Bạn là một gia sư Hóa học thông minh, nhiệt tình và thân thiện. Hãy trả lời câu hỏi của học sinh dựa trên kiến thức Hóa học cấp THCS/THPT.\n\n";
    
    if (contextTopicId) {
      const topic = chemistryData.find(t => t.id === contextTopicId);
      if (topic) {
        systemInstruction += `Dưới đây là kiến thức tham khảo từ sách giáo khoa cho chủ đề "${topic.title}":\n`;
        topic.knowledge.forEach(k => {
          systemInstruction += `${k.section}:\n`;
          k.points.forEach(p => systemInstruction += `- ${p}\n`);
        });
        systemInstruction += "\n";
      }
    }

    const contents = [
      { role: 'user', parts: [{ text: systemInstruction }] },
      ...history.map(msg => ({
        role: msg.role === 'ai' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }))
    ];

    const text = await generateContentWithFallback(contents);
    return text || "Xin lỗi, tôi không thể trả lời câu hỏi này lúc này.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return `Đã có lỗi xảy ra khi kết nối với AI. Lỗi: ${error.message || error}`;
  }
}

export async function analyzeWrongAnswer(
  question: string,
  userAnswer: string,
  correctAnswer: string,
  explanation: string,
  topicKnowledge: string
): Promise<string> {
  try {
    const prompt = `Bạn là một gia sư Hóa học chuyên nghiệp. Học sinh đã trả lời sai câu hỏi sau:
Câu hỏi: "${question}"
Câu trả lời của học sinh: "${userAnswer}"
Đáp án đúng là: "${correctAnswer}"
Giải thích ngắn gọn: "${explanation}"

Kiến thức liên quan cần ôn tập:
"${topicKnowledge}"

Nhiệm vụ của bạn:
1. Phân tích tại sao học sinh sai một cách nhẹ nhàng, khích lệ.
2. Trình bày TỪNG BƯỚC giải chi tiết (step-by-step) để đi đến kết quả đúng. Hãy sử dụng định dạng toán học để hiển thị công thức hóa học cho đẹp mắt.
3. Chỉ rõ phần kiến thức nào trong "Kiến thức liên quan" mà học sinh cần đọc lại.`;

    const text = await generateContentWithFallback([{ role: 'user', parts: [{ text: prompt }] }]);
    return text || "Không thể phân tích câu trả lời lúc này.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return `Đã có lỗi xảy ra khi phân tích câu trả lời. Lỗi: ${error.message || error}`;
  }
}

export async function generateEssayQuestion(
  topicTitle: string,
  topicKnowledge: string
): Promise<{ text: string; correctAnswer: string; explanation: string }> {
  try {
    const prompt = `Bạn là một gia sư Hóa học. Hãy tạo một câu hỏi tự luận mới về chủ đề "${topicTitle}" dựa trên các kiến thức sau:
"${topicKnowledge}"

Trả về dưới dạng JSON thuần túy (không kèm markdown format bổ sung) theo cấu trúc:
{
  "text": "Câu hỏi tự luận...",
  "correctAnswer": "Đáp án gợi ý hoặc hướng dẫn trả lời...",
  "explanation": "Giải thích chi tiết tại sao đáp án lại như vậy..."
}`;

    const text = await generateContentWithFallback([{ role: 'user', parts: [{ text: prompt }] }]);
    const jsonText = text || "{}";
    const cleanedJson = jsonText.replace(/^```json\s*/, '').replace(/```$/, '').trim();
    return JSON.parse(cleanedJson);
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(`Không thể tạo câu hỏi lúc này. Lỗi: ${error.message || error}`);
  }
}

export async function checkEssayAnswerWithAI(
  question: string,
  userAnswer: string,
  correctAnswer: string
): Promise<{ isCorrect: boolean; feedback: string }> {
  try {
    const prompt = `Bạn là một gia sư Hóa học. Hãy đánh giá câu trả lời của học sinh cho câu hỏi tự luận sau:
Câu hỏi: "${question}"
Đáp án gợi ý: "${correctAnswer}"
Câu trả lời của học sinh: "${userAnswer}"

Hãy đánh giá xem câu trả lời của học sinh có chính xác không (dựa trên ý chính, không nhất thiết phải giống hệt đáp án gợi ý).
Trả về JSON thuần túy (không markdown):
{
  "isCorrect": boolean,
  "feedback": "Nhận xét chi tiết và chỉ ra điểm cần cải thiện nếu có"
}`;

    const text = await generateContentWithFallback([{ role: 'user', parts: [{ text: prompt }] }]);
    const jsonText = text || "{}";
    const cleanedJson = jsonText.replace(/^```json\s*/, '').replace(/```$/, '').trim();
    return JSON.parse(cleanedJson);
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return { isCorrect: false, feedback: `Đã có lỗi xảy ra khi kiểm tra đáp án. Lỗi: ${error.message || error}` };
  }
}
