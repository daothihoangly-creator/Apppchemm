export type QuestionType = 'mcq' | 'true_false' | 'short_answer' | 'essay';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Knowledge {
  section: string;
  points: string[];
}

export interface Topic {
  id: string;
  title: string;
  knowledge: Knowledge[];
  questions: Question[];
}

export const chemistryData: Topic[] = [
  {
    id: 'topic-1',
    title: 'Chủ đề 1: Biến đổi vật lí và biến đổi hóa học',
    knowledge: [
      {
        section: 'I. Biến đổi vật lí',
        points: [
          'Khi vật thể bị biến đổi về hình dạng, trạng thái, kích thước, … mà vẫn giữ nguyên chất ban đầu được gọi là biến đổi vật lí.',
          'Ví dụ: Biến đổi trạng thái của nước đá, thay đổi hình dạng của vật thể.'
        ]
      },
      {
        section: 'II. Biến đổi hóa học',
        points: [
          'Khi chất bị biến đổi tạo ra chất khác, được gọi là sự biến đổi hóa học.',
          'Ví dụ: Phản ứng giữa potassium ($K$) và nước, Calcium oxide ($CaO$) tác dụng với nước, Quang hợp ở cây xanh.'
        ]
      }
    ],
    questions: [
      {
        id: 'q1-1',
        type: 'mcq',
        text: 'Biến đổi hoá học là',
        options: [
          'A. sự biến đổi về trạng thái hay hình dạng của chất.',
          'B. sự thay đổi về thể tích của chất.',
          'C. sự biến đổi từ chất này thành chất mới.',
          'D. sự biến đổi từ dạng năng lượng này thành dạng năng lượng khác.'
        ],
        correctAnswer: 'C',
        explanation: 'Biến đổi hóa học là quá trình chất bị biến đổi tạo ra chất khác (chất mới).'
      },
      {
        id: 'q1-2',
        type: 'mcq',
        text: 'Dấu hiệu chính để phân biệt biến đổi vật lí và biến đổi hoá học là',
        options: [
          'A. sự thay đổi về màu sắc của chất.',
          'B. sự xuất hiện chất mới.',
          'C. sự thay đổi về trạng thái của chất.',
          'D. sự thay đổi về hình dạng của chất.'
        ],
        correctAnswer: 'B',
        explanation: 'Sự xuất hiện chất mới là dấu hiệu đặc trưng nhất của biến đổi hóa học.'
      },
      {
        id: 'q1-3',
        type: 'true_false',
        text: 'Cô cạn nước biển để lấy muối là biến đổi hoá học. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Cô cạn nước biển chỉ là sự thay đổi trạng thái (nước bay hơi, muối kết tinh), không tạo ra chất mới nên là biến đổi vật lí.'
      },
      {
        id: 'q1-4',
        type: 'true_false',
        text: 'Nấu rượu từ gạo, ngô, sắn, ... là biến đổi hoá học. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Quá trình lên men rượu tạo ra chất mới (rượu ethyl alcohol) từ tinh bột.'
      },
      {
        id: 'q1-5',
        type: 'short_answer',
        text: 'Nêu những điểm khác nhau giữa sự biến đổi vật lí và sự biến đổi hoá học.',
        correctAnswer: 'Biến đổi vật lí không tạo ra chất mới, chỉ thay đổi trạng thái, hình dạng. Biến đổi hóa học tạo ra chất mới.',
        explanation: 'Điểm khác nhau cơ bản: Biến đổi vật lí: chất có sự biến đổi về trạng thái, kích thước, … nhưng vẫn giữ nguyên là chất ban đầu. Biến đổi hoá học: chất có sự biến đổi tạo ra chất khác.'
      },
      {
        id: 'q1-6',
        type: 'mcq',
        text: 'Trong các biến đổi sau, biến đổi nào là biến đổi vật lí?',
        options: [
          'A. Gỗ cháy thành than.',
          'B. Cơm bị ôi thiu.',
          'C. Sữa chua lên men.',
          'D. Nước bay hơi khi bị đun sôi.'
        ],
        correctAnswer: 'D',
        explanation: 'Nước bay hơi chỉ là sự thay đổi trạng thái vật lí.'
      },
      {
        id: 'q1-7',
        type: 'mcq',
        text: 'Biến đổi nào sau đây là biến đổi hoá học?',
        options: [
          'A. Thanh sắt để lâu ngày trong không khí sẽ bị gỉ sét.',
          'B. Đèn tín hiệu giao thông chuyển từ màu xanh sang vàng rồi chuyển sang màu đỏ.',
          'C. Cho cốc nước vào tủ lạnh thì nước đông thành đá.',
          'D. Khi Mặt Trời mọc, những giọt sương tan dần.'
        ],
        correctAnswer: 'A',
        explanation: 'Sắt bị gỉ sét là quá trình oxy hóa tạo ra chất mới (gỉ sắt).'
      },
      {
        id: 'q1-8',
        type: 'mcq',
        text: 'Quá trình nào sau đây là biến đổi hoá học?',
        options: [
          'A. Đốt cháy cồn trong đĩa.',
          'B. Hơ nóng chiếc thìa inox.',
          'C. Hoà tan muối ăn vào nước.',
          'D. Nước hoa trong lọ mở nắp bị bay hơi.'
        ],
        correctAnswer: 'A',
        explanation: 'Đốt cháy cồn là phản ứng hóa học tạo ra khí $CO_2$ và hơi nước.'
      },
      {
        id: 'q1-9',
        type: 'mcq',
        text: 'Quá trình nào sau đây chỉ xảy ra biến đổi vật lí?',
        options: [
          'A. Đốt cháy củi trong bếp.',
          'B. Thắp sáng bóng đèn dây tóc.',
          'C. Đốt sợi dây đồng trên lửa đèn cồn.',
          'D. Để sợi dây thép ngoài không khí ẩm bị gỉ.'
        ],
        correctAnswer: 'B',
        explanation: 'Thắp sáng bóng đèn dây tóc chỉ là sự thay đổi năng lượng (điện năng thành nhiệt năng và quang năng), không tạo ra chất mới.'
      },
      {
        id: 'q1-10',
        type: 'mcq',
        text: 'Sản xuất vôi được tiến hành qua hai công đoạn chính: Đá vôi được đập thành cục nhỏ (1). Đá vôi đập nhỏ được nung nóng thu được vôi sống và khí carbon dioxide (2). Ở công đoạn nào xảy ra biến đổi vật lí, công đoạn nào xảy ra biến đổi hoá học?',
        options: [
          'A. Công đoạn 1: Hóa học, công đoạn 2: Vật lí.',
          'B. Cả 2 công đoạn: Vật lí.',
          'C. Cả 2 công đoạn: Hóa học.',
          'D. Công đoạn 1: Vật lí, công đoạn 2: Hóa học.'
        ],
        correctAnswer: 'D',
        explanation: 'Đập nhỏ là biến đổi vật lí. Nung đá vôi là phản ứng hóa học tạo ra chất mới.'
      },
      {
        id: 'q1-11',
        type: 'mcq',
        text: 'Quá trình nào sau đây là biến đổi hoá học?',
        options: [
          'A. Sữa để lâu bị chua.',
          'B. Cồn y tế để trong lọ không đậy nắp bị bay hơi.',
          'C. Khi nhiệt độ nóng dần lên, băng ở hai cực Trái Đất tan ra.',
          'D. Đun nóng iodine rắn chuyển thành hơi.'
        ],
        correctAnswer: 'A',
        explanation: 'Sữa để lâu bị chua do quá trình lên men tạo ra acid mới.'
      },
      {
        id: 'q1-12',
        type: 'mcq',
        text: 'Hiện tượng nào sau đây là biến đổi vật lí?',
        options: [
          'A. Ma trơi là hiện tượng khí phosphine bốc cháy.',
          'B. Đun nóng iodine rắn chuyển thành hơi.',
          'C. Khi nhiệt độ nóng dần lên, băng ở hai cực Trái Đất tan ra.',
          'D. Cả B và C đều đúng.'
        ],
        correctAnswer: 'D',
        explanation: 'Cả việc iodine thăng hoa và băng tan đều là sự thay đổi trạng thái vật lí.'
      },
      {
        id: 'q1-13',
        type: 'essay',
        text: 'Hãy kể thêm vài ví dụ cho biến đổi hoá học và dấu hiệu chính để phân biệt biến đổi hoá học với biến đổi vật lí.',
        correctAnswer: 'Ví dụ: Củi cháy thành than, Con dao bằng sắt bị gỉ, Cơm bị thiu. Dấu hiệu chính: có sự tạo thành chất mới.',
        explanation: 'Dấu hiệu chính để phân biệt là có sự tạo thành chất mới.'
      },
      {
        id: 'q1-14',
        type: 'essay',
        text: 'Tìm một số ví dụ để thấy được những lợi ích của biến đổi vật lí và biến đổi hoá học phục vụ cho đời sống.',
        correctAnswer: 'Biến đổi vật lí: Phơi khô thóc, ngô để bảo quản. Biến đổi hóa học: Đốt cháy khí gas để đun nấu, đốt cháy nhiên liệu trong nhà máy nhiệt điện.',
        explanation: 'Biến đổi vật lí giúp bảo quản thực phẩm, biến đổi hóa học cung cấp năng lượng.'
      },
      {
        id: 'q1-15',
        type: 'true_false',
        text: 'Trứng gà để lâu ngày bị ung là sự biến đổi vật lí. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Trứng bị ung là do quá trình phân hủy chất protein tạo ra chất mới có mùi thối.'
      },
      {
        id: 'q1-16',
        type: 'true_false',
        text: 'Giũa thanh sắt thu được mạt sắt là sự biến đổi vật lí. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Chỉ thay đổi hình dạng và kích thước của sắt, không tạo ra chất mới.'
      },
      {
        id: 'q1-17',
        type: 'true_false',
        text: 'Quá trình chuyển hoá lipid (chất béo) trong cơ thể người thành glycerol và acid béo là sự biến đổi vật lí. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Đây là quá trình biến đổi hóa học tạo ra các chất mới.'
      },
      {
        id: 'q1-18',
        type: 'short_answer',
        text: 'Nêu hiện tượng xảy ra khi chiên mỡ quá lửa và giải thích tại sao đó là biến đổi hóa học.',
        correctAnswer: 'Mỡ bị khét, có mùi lạ. Đây là biến đổi hóa học vì mỡ đã bị biến đổi thành than và các khí khác.',
        explanation: 'Khi đun quá lửa có mùi khét, mỡ đã bị biến đổi thành chất mới (than và các khí khác).'
      },
      {
        id: 'q1-19',
        type: 'short_answer',
        text: 'Mô tả các hiện tượng xảy ra trong quá trình nến cháy và chỉ ra giai đoạn diễn ra sự biến đổi vật lí.',
        correctAnswer: 'Nến nóng chảy thấm vào bấc và chuyển thành hơi là biến đổi vật lí. Hơi nến cháy là biến đổi hóa học.',
        explanation: 'Nến chảy lỏng thấm vào bấc và nến lỏng chuyển thành hơi là sự thay đổi về trạng thái, không có sự tạo thành chất mới.'
      },
      {
        id: 'q1-20',
        type: 'true_false',
        text: 'Khi chiên mỡ, mỡ bị chảy lỏng là sự biến đổi hóa học. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Mỡ bị chảy lỏng chỉ là sự thay đổi trạng thái từ rắn sang lỏng, không sinh ra chất mới.'
      }
    ]
  },
  {
    id: 'topic-2',
    title: 'Chủ đề 2: Phản ứng hoá học và năng lượng',
    knowledge: [
      {
        section: 'I. Phản ứng hoá học',
        points: [
          'Quá trình biến đổi chất này thành chất khác được gọi là phản ứng hoá học.',
          'Chất tham gia phản ứng gọi là chất đầu, chất mới tạo thành gọi là sản phẩm.',
          'Trong phản ứng hoá học, có sự phá vỡ liên kết cũ và hình thành liên kết mới.'
        ]
      },
// ... inside chemistryData.ts, updating knowledge section, for example in a new or expanded topic ...
      {
        section: 'III. Độ tan',
        points: [
          'Độ tan (S) là số gam tối đa của một chất tan trong 100g nước để tạo thành dung dịch bão hòa ở một nhiệt độ, áp suất xác định.',
          'Công thức tính độ tan: $S = \\frac{m_{ct}}{m_{dm}} \\times 100$',
          'Trong đó:',
          '- $S$: Độ tan (g/100g nước).',
          '- $m_{ct}$: Khối lượng chất tan (gam).',
          '- $m_{dm}$: Khối lượng dung môi (nước, tính bằng gam).'
        ]
      }
    ],
    questions: [
      {
        id: 'q2-1',
        type: 'mcq',
        text: 'Làm thế nào để biết có phản ứng hoá học xảy ra?',
        options: [
          'A. Dựa vào mùi của sản phẩm.',
          'B. Dựa vào màu của sản phẩm.',
          'C. Dựa vào sự tỏa nhiệt.',
          'D. Dựa vào dấu hiệu có chất mới tạo thành.'
        ],
        correctAnswer: 'D',
        explanation: 'Dấu hiệu chắc chắn nhất của phản ứng hóa học là có chất mới tạo thành.'
      },
      {
        id: 'q2-2',
        type: 'mcq',
        text: 'Phản ứng tỏa nhiệt là phản ứng',
        options: [
          'A. giải phóng năng lượng dưới dạng nhiệt vào môi trường.',
          'B. hấp thụ năng lượng dưới dạng nhiệt từ môi trường.',
          'C. giải phóng năng lượng dưới dạng ánh sáng vào môi trường.',
          'D. hấp thụ năng lượng dưới dạng ánh sáng từ môi trường.'
        ],
        correctAnswer: 'A',
        explanation: 'Theo định nghĩa, phản ứng tỏa nhiệt giải phóng nhiệt năng ra môi trường.'
      },
      {
        id: 'q2-3',
        type: 'true_false',
        text: 'Phản ứng thu nhiệt là phản ứng hấp thụ năng lượng từ môi trường. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Phản ứng thu nhiệt cần cung cấp năng lượng từ môi trường để xảy ra.'
      },
      {
        id: 'q2-4',
        type: 'mcq',
        text: 'Dấu hiệu nào sau đây không phải là dấu hiệu của phản ứng hoá học?',
        options: [
          'A. Sự thay đổi màu sắc.',
          'B. Sự tạo thành chất kết tủa.',
          'C. Sự thay đổi trạng thái vật lí.',
          'D. Sự giải phóng khí.'
        ],
        correctAnswer: 'C',
        explanation: 'Sự thay đổi trạng thái vật lí (như nóng chảy, bay hơi) không phải là dấu hiệu của phản ứng hóa học.'
      },
      {
        id: 'q2-5',
        type: 'short_answer',
        text: 'Nêu ví dụ về một phản ứng tỏa nhiệt trong đời sống.',
        correctAnswer: 'Phản ứng đốt cháy củi, gas, xăng dầu.',
        explanation: 'Các phản ứng đốt cháy nhiên liệu đều tỏa nhiệt mạnh.'
      },
      {
        id: 'q2-6',
        type: 'mcq',
        text: 'Trong phản ứng hóa học, yếu tố nào sau đây được bảo toàn?',
        options: [
          'A. Số phân tử.',
          'B. Số nguyên tử của mỗi nguyên tố.',
          'C. Số chất.',
          'D. Số mol khí.'
        ],
        correctAnswer: 'B',
        explanation: 'Trong phản ứng hóa học, số nguyên tử của mỗi nguyên tố được bảo toàn.'
      },
      {
        id: 'q2-7',
        type: 'mcq',
        text: 'Phản ứng nào sau đây là phản ứng thu nhiệt?',
        options: [
          'A. Đốt cháy than.',
          'B. Phản ứng phân hủy đá vôi bằng nhiệt.',
          'C. Phản ứng giữa acid và base.',
          'D. Phản ứng giữa sắt và lưu huỳnh.'
        ],
        correctAnswer: 'B',
        explanation: 'Phản ứng phân hủy đá vôi ($CaCO_3$) cần cung cấp nhiệt liên tục, là phản ứng thu nhiệt.'
      },
      {
        id: 'q2-8',
        type: 'true_false',
        text: 'Phản ứng hóa học chỉ xảy ra khi có sự thay đổi màu sắc. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Phản ứng hóa học có thể xảy ra mà không có sự thay đổi màu sắc, ví dụ như phản ứng tỏa nhiệt không màu.'
      },
      {
        id: 'q2-9',
        type: 'mcq',
        text: 'Khi nung nóng hỗn hợp sắt và lưu huỳnh, phản ứng xảy ra là phản ứng:',
        options: [
          'A. Tỏa nhiệt.',
          'B. Thu nhiệt.',
          'C. Không tỏa nhiệt cũng không thu nhiệt.',
          'D. Vừa tỏa vừa thu nhiệt.'
        ],
        correctAnswer: 'A',
        explanation: 'Phản ứng giữa sắt và lưu huỳnh là phản ứng tỏa nhiệt.'
      },
      {
        id: 'q2-10',
        type: 'short_answer',
        text: 'Chất tham gia phản ứng và sản phẩm là gì?',
        correctAnswer: 'Chất tham gia là chất đầu, sản phẩm là chất mới tạo thành.',
        explanation: 'Chất tham gia là chất bị biến đổi trong phản ứng, sản phẩm là chất mới được tạo ra.'
      },
      {
        id: 'q2-11',
        type: 'mcq',
        text: 'Phản ứng hóa học xảy ra khi:',
        options: [
          'A. Các chất tiếp xúc với nhau.',
          'B. Có chất mới tạo thành.',
          'C. Có sự thay đổi trạng thái.',
          'D. Cả A và B.'
        ],
        correctAnswer: 'D',
        explanation: 'Phản ứng hóa học xảy ra khi các chất tiếp xúc với nhau và tạo ra chất mới.'
      },
      {
        id: 'q2-12',
        type: 'true_false',
        text: 'Phản ứng đốt cháy xăng dầu là phản ứng tỏa nhiệt. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Phản ứng đốt cháy nhiên liệu như xăng dầu luôn tỏa nhiệt rất lớn.'
      },
      {
        id: 'q2-13',
        type: 'mcq',
        text: 'Dấu hiệu nào sau đây là dấu hiệu của phản ứng hóa học?',
        options: [
          'A. Sự tạo thành chất kết tủa.',
          'B. Sự thay đổi màu sắc.',
          'C. Sự giải phóng khí.',
          'D. Tất cả các phương án trên.'
        ],
        correctAnswer: 'D',
        explanation: 'Tất cả các hiện tượng trên đều có thể là dấu hiệu của phản ứng hóa học.'
      },
      {
        id: 'q2-14',
        type: 'essay',
        text: 'Giải thích tại sao trong phản ứng hóa học, khối lượng các chất được bảo toàn.',
        correctAnswer: 'Vì trong phản ứng hóa học, các nguyên tử chỉ sắp xếp lại, không bị mất đi hay sinh ra thêm.',
        explanation: 'Khối lượng được bảo toàn vì số lượng và loại nguyên tử không thay đổi.'
      },
      {
        id: 'q2-15',
        type: 'short_answer',
        text: 'Nêu một ví dụ về phản ứng hóa học có sự thay đổi màu sắc.',
        correctAnswer: 'Phản ứng giữa sắt và dung dịch đồng(II) sulfate.',
        explanation: 'Sắt đẩy đồng ra khỏi dung dịch, làm dung dịch chuyển từ màu xanh sang không màu và có chất rắn màu đỏ bám vào sắt.'
      },
      {
        id: 'q2-16',
        type: 'true_false',
        text: 'Phản ứng thu nhiệt không cần cung cấp năng lượng. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Phản ứng thu nhiệt bắt buộc phải cung cấp năng lượng (thường là nhiệt) để phản ứng xảy ra.'
      },
      {
        id: 'q2-17',
        type: 'mcq',
        text: 'Phản ứng nào sau đây là phản ứng tỏa nhiệt?',
        options: [
          'A. Phản ứng nung đá vôi.',
          'B. Phản ứng hòa tan ammonium nitrate vào nước.',
          'C. Phản ứng đốt cháy magnesium.',
          'D. Phản ứng điện phân nước.'
        ],
        correctAnswer: 'C',
        explanation: 'Phản ứng đốt cháy magnesium tỏa nhiệt rất mạnh.'
      },
      {
        id: 'q2-18',
        type: 'short_answer',
        text: 'Tại sao khi nung đá vôi cần phải cung cấp nhiệt liên tục?',
        correctAnswer: 'Vì đây là phản ứng thu nhiệt.',
        explanation: 'Phản ứng phân hủy đá vôi là phản ứng thu nhiệt, nếu ngừng cung cấp nhiệt phản ứng sẽ dừng lại.'
      },
      {
        id: 'q2-19',
        type: 'true_false',
        text: 'Trong phản ứng hóa học, liên kết giữa các nguyên tử được giữ nguyên. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Trong phản ứng hóa học, liên kết cũ bị phá vỡ và liên kết mới được hình thành.'
      },
      {
        id: 'q2-20',
        type: 'mcq',
        text: 'Phản ứng hóa học là:',
        options: [
          'A. Quá trình biến đổi chất này thành chất khác.',
          'B. Quá trình biến đổi chất này thành chất khác, có sự thay đổi về liên kết.',
          'C. Quá trình biến đổi chất này thành chất khác, có sự thay đổi về liên kết và năng lượng.',
          'D. Tất cả đều đúng.'
        ],
        correctAnswer: 'D',
        explanation: 'Phản ứng hóa học bao gồm sự biến đổi chất, thay đổi liên kết và thường kèm theo sự thay đổi năng lượng.'
      }
    ]
  },
  {
    id: 'topic-3',
    title: 'Chủ đề 3: Định luật bảo toàn khối lượng - Phương trình hoá học',
    knowledge: [
      {
        section: 'I. Định luật bảo toàn khối lượng',
        points: [
          'Trong một phản ứng hoá học, tổng khối lượng của các chất sản phẩm bằng tổng khối lượng của các chất tham gia phản ứng.',
          'Phương trình: $m_A + m_B = m_C + m_D$'
        ]
      },
      {
        section: 'II. Phương trình hoá học',
        points: [
          'Phương trình hoá học biểu diễn phản ứng hoá học bằng công thức hoá học của các chất tham gia và chất sản phẩm.',
          'Các bước lập PTHH: Viết sơ đồ phản ứng -> Cân bằng số nguyên tử của mỗi nguyên tố -> Viết phương trình hoá học hoàn chỉnh.'
        ]
      }
    ],
    questions: [
      {
        id: 'q3-1',
        type: 'mcq',
        text: 'Cho phản ứng hóa học sau: $aA + bB \\rightarrow cC + dD$. Chọn đáp án đúng về định luật bảo toàn khối lượng?',
        options: [
          'A. $m_A + m_B = m_C + m_D$.',
          'B. $m_A + m_B > m_C + m_D$.',
          'C. $m_A + m_D = m_B + m_C$.',
          'D. $m_A + m_B < m_C + m_D$.'
        ],
        correctAnswer: 'A',
        explanation: 'Tổng khối lượng các chất tham gia (A, B) bằng tổng khối lượng các chất sản phẩm (C, D).'
      },
      {
        id: 'q3-2',
        type: 'true_false',
        text: 'Trong một phản ứng hoá học, số phân tử của mỗi chất luôn được bảo toàn. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Trong phản ứng hóa học, số nguyên tử của mỗi nguyên tố được bảo toàn, còn số phân tử có thể thay đổi.'
      },
      {
        id: 'q3-3',
        type: 'mcq',
        text: 'Hệ số cân bằng của phương trình $Fe + O_2 \\rightarrow Fe_3O_4$ lần lượt là:',
        options: [
          'A. 3, 2, 1.',
          'B. 4, 3, 2.',
          'C. 3, 4, 2.',
          'D. 2, 3, 4.'
        ],
        correctAnswer: 'A',
        explanation: 'Phương trình cân bằng là $3Fe + 2O_2 \\rightarrow Fe_3O_4$. Hệ số là 3, 2, 1.'
      },
      {
        id: 'q3-4',
        type: 'true_false',
        text: 'Định luật bảo toàn khối lượng chỉ áp dụng cho phản ứng có chất khí. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Định luật bảo toàn khối lượng áp dụng cho mọi phản ứng hóa học.'
      },
      {
        id: 'q3-5',
        type: 'short_answer',
        text: 'Nêu ý nghĩa của phương trình hóa học.',
        correctAnswer: 'Cho biết tỉ lệ số nguyên tử, số phân tử giữa các chất trong phản ứng.',
        explanation: 'Phương trình hóa học cho biết tỉ lệ số nguyên tử, số phân tử giữa các chất.'
      },
      {
        id: 'q3-6',
        type: 'mcq',
        text: 'Cho phản ứng: $2H_2 + O_2 \\rightarrow 2H_2O$. Tỉ lệ số phân tử $H_2 : O_2 : H_2O$ là:',
        options: [
          'A. 1 : 1 : 1.',
          'B. 2 : 1 : 2.',
          'C. 1 : 2 : 1.',
          'D. 2 : 2 : 1.'
        ],
        correctAnswer: 'B',
        explanation: 'Tỉ lệ hệ số là 2 : 1 : 2.'
      },
      {
        id: 'q3-7',
        type: 'mcq',
        text: 'Đốt cháy hoàn toàn 4g khí methane ($CH_4$) trong 16g khí oxygen ($O_2$), thu được 11g khí carbon dioxide ($CO_2$) và một lượng nước ($H_2O$). Khối lượng nước thu được là:',
        options: [
          'A. 9g.',
          'B. 10g.',
          'C. 8g.',
          'D. 7g.'
        ],
        correctAnswer: 'A',
        explanation: 'Theo ĐLBTKL: $m_{CH_4} + m_{O_2} = m_{CO_2} + m_{H_2O} \\rightarrow 4 + 16 = 11 + m_{H_2O} \\rightarrow m_{H_2O} = 9g$.'
      },
      {
        id: 'q3-8',
        type: 'true_false',
        text: 'Trong phương trình hóa học, có thể thay đổi chỉ số trong công thức hóa học để cân bằng. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Chỉ được thay đổi hệ số trước công thức, không được thay đổi chỉ số trong công thức.'
      },
      {
        id: 'q3-9',
        type: 'mcq',
        text: 'Cân bằng phương trình: $Al + HCl \\rightarrow AlCl_3 + H_2$. Hệ số cân bằng là:',
        options: [
          'A. 2, 6, 2, 3.',
          'B. 1, 3, 1, 1.5.',
          'C. 2, 3, 2, 3.',
          'D. 1, 6, 1, 3.'
        ],
        correctAnswer: 'A',
        explanation: 'Phương trình cân bằng: $2Al + 6HCl \\rightarrow 2AlCl_3 + 3H_2$.'
      },
      {
        id: 'q3-10',
        type: 'short_answer',
        text: 'Phát biểu định luật bảo toàn khối lượng.',
        correctAnswer: 'Trong một phản ứng hoá học, tổng khối lượng của các chất sản phẩm bằng tổng khối lượng của các chất tham gia phản ứng.',
        explanation: 'Đây là nội dung định luật bảo toàn khối lượng.'
      },
      {
        id: 'q3-11',
        type: 'mcq',
        text: 'Cho phản ứng: $CaCO_3 \\rightarrow CaO + CO_2$. Nếu nung 100g $CaCO_3$ thu được 56g $CaO$. Khối lượng $CO_2$ thoát ra là:',
        options: [
          'A. 44g.',
          'B. 50g.',
          'C. 30g.',
          'D. 40g.'
        ],
        correctAnswer: 'A',
        explanation: '$m_{CO_2} = m_{CaCO_3} - m_{CaO} = 100 - 56 = 44g$.'
      },
      {
        id: 'q3-12',
        type: 'true_false',
        text: 'Số nguyên tử của mỗi nguyên tố được bảo toàn trong phản ứng hóa học. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Số nguyên tử của mỗi nguyên tố không thay đổi trong phản ứng hóa học.'
      },
      {
        id: 'q3-13',
        type: 'mcq',
        text: 'Cân bằng phương trình: $P + O_2 \\rightarrow P_2O_5$. Hệ số cân bằng là:',
        options: [
          'A. 4, 5, 2.',
          'B. 2, 5, 4.',
          'C. 1, 5, 2.',
          'D. 4, 2, 5.'
        ],
        correctAnswer: 'A',
        explanation: 'Phương trình cân bằng: $4P + 5O_2 \\rightarrow 2P_2O_5$.'
      },
      {
        id: 'q3-14',
        type: 'essay',
        text: 'Tại sao khi cân bằng phương trình hóa học, ta chỉ được thay đổi hệ số mà không được thay đổi chỉ số?',
        correctAnswer: 'Thay đổi chỉ số làm thay đổi chất, trong khi hệ số chỉ cho biết số lượng phân tử.',
        explanation: 'Chỉ số trong công thức hóa học xác định thành phần của chất, thay đổi chỉ số là thay đổi chất đó. Hệ số chỉ xác định số lượng phân tử tham gia phản ứng.'
      },
      {
        id: 'q3-15',
        type: 'short_answer',
        text: 'Nêu các bước lập phương trình hóa học.',
        correctAnswer: '1. Viết sơ đồ phản ứng. 2. Cân bằng số nguyên tử mỗi nguyên tố. 3. Viết phương trình hoàn chỉnh.',
        explanation: 'Đây là 3 bước cơ bản để lập phương trình hóa học.'
      },
      {
        id: 'q3-16',
        type: 'true_false',
        text: 'Tổng khối lượng chất tham gia luôn bằng tổng khối lượng sản phẩm trong mọi phản ứng hóa học. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Định luật bảo toàn khối lượng luôn đúng cho mọi phản ứng hóa học.'
      },
      {
        id: 'q3-17',
        type: 'mcq',
        text: 'Cân bằng phương trình: $NaOH + CuCl_2 \\rightarrow Cu(OH)_2 + NaCl$. Hệ số cân bằng là:',
        options: [
          'A. 2, 1, 1, 2.',
          'B. 1, 1, 1, 1.',
          'C. 2, 2, 1, 2.',
          'D. 1, 2, 1, 2.'
        ],
        correctAnswer: 'A',
        explanation: 'Phương trình cân bằng: $2NaOH + CuCl_2 \\rightarrow Cu(OH)_2 + 2NaCl$.'
      },
      {
        id: 'q3-18',
        type: 'short_answer',
        text: 'Làm thế nào để biết một phương trình hóa học đã được cân bằng?',
        correctAnswer: 'Số nguyên tử của mỗi nguyên tố ở hai vế bằng nhau.',
        explanation: 'Phương trình cân bằng khi số nguyên tử của mỗi nguyên tố ở vế trái bằng vế phải.'
      },
      {
        id: 'q3-19',
        type: 'true_false',
        text: 'Trong phản ứng hóa học, khối lượng của chất khí thoát ra không được tính vào tổng khối lượng sản phẩm. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Khối lượng của chất khí thoát ra phải được tính vào tổng khối lượng sản phẩm.'
      },
      {
        id: 'q3-20',
        type: 'mcq',
        text: 'Cho phản ứng: $Mg + HCl \\rightarrow MgCl_2 + H_2$. Hệ số cân bằng là:',
        options: [
          'A. 1, 2, 1, 1.',
          'B. 1, 1, 1, 1.',
          'C. 2, 1, 2, 1.',
          'D. 1, 2, 2, 1.'
        ],
        correctAnswer: 'A',
        explanation: 'Phương trình cân bằng: $Mg + 2HCl \\rightarrow MgCl_2 + H_2$.'
      }
    ]
  },
  {
    id: 'topic-4',
    title: 'Chủ đề 4: Mol và tỉ khối của chất khí',
    knowledge: [
      {
        section: 'I. Mol và Khối lượng mol',
        points: [
          'Mol là lượng chất có chứa $6,022 \\times 10^{23}$ nguyên tử hay phân tử của chất đó (Số Avogadro $N_A$).',
          'Khối lượng mol (M) của một chất là khối lượng tính bằng gam của 1 mol chất đó (đơn vị: g/mol).'
        ]
      },
      {
        section: 'II. Thể tích mol chất khí và Tỉ khối',
        points: [
          'Thể tích mol chất khí ở điều kiện chuẩn (25°C, 1 bar) là 24,79 lít.',
          'Tỉ khối của khí A so với khí B: $d_{A/B} = \\frac{M_A}{M_B}$.'
        ]
      }
    ],
    questions: [
      {
        id: 'q4-1',
        type: 'mcq',
        text: '1 mol nước có chứa khoảng bao nhiêu phân tử nước?',
        options: [
          'A. $6.10^{23}$.',
          'B. $12.10^{23}$.',
          'C. $18.10^{23}$.',
          'D. $24.10^{23}$.'
        ],
        correctAnswer: 'A',
        explanation: '1 mol của bất kỳ chất nào cũng chứa khoảng $6,022 \\times 10^{23}$ hạt vi mô (phân tử/nguyên tử) của chất đó.'
      },
      {
        id: 'q4-2',
        type: 'short_answer',
        text: 'Công thức tính tỉ khối của khí A so với khí B là gì?',
        correctAnswer: '$d_{A/B} = \\frac{M_A}{M_B}$',
        explanation: 'Tỉ khối của khí A so với khí B là tỉ số giữa khối lượng mol của khí A và khối lượng mol của khí B.'
      },
      {
        id: 'q4-3',
        type: 'mcq',
        text: 'Khối lượng mol của $O_2$ là:',
        options: [
          'A. 16 g/mol.',
          'B. 32 g/mol.',
          'C. 8 g/mol.',
          'D. 64 g/mol.'
        ],
        correctAnswer: 'B',
        explanation: '$M_{O_2} = 16 \\times 2 = 32$ g/mol.'
      },
      {
        id: 'q4-4',
        type: 'true_false',
        text: 'Thể tích mol của các chất khí ở cùng điều kiện nhiệt độ và áp suất là bằng nhau. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Theo định luật Avogadro, ở cùng điều kiện, 1 mol các chất khí khác nhau đều chiếm thể tích bằng nhau.'
      },
      {
        id: 'q4-5',
        type: 'short_answer',
        text: 'Số Avogadro là bao nhiêu?',
        correctAnswer: '$6,022 \\times 10^{23}$',
        explanation: 'Số Avogadro ($N_A$) là số hạt vi mô có trong 1 mol chất.'
      },
      {
        id: 'q4-6',
        type: 'mcq',
        text: 'Khối lượng của 0,5 mol $CO_2$ là:',
        options: [
          'A. 22g.',
          'B. 44g.',
          'C. 11g.',
          'D. 88g.'
        ],
        correctAnswer: 'A',
        explanation: '$m = n \\times M = 0,5 \\times 44 = 22$g.'
      },
      {
        id: 'q4-7',
        type: 'mcq',
        text: 'Tỉ khối của khí $CO_2$ so với không khí là:',
        options: [
          'A. 1,52.',
          'B. 0,5.',
          'C. 2,0.',
          'D. 1,0.'
        ],
        correctAnswer: 'A',
        explanation: '$d_{CO_2/kk} = 44 / 29 \\approx 1,52$.'
      },
      {
        id: 'q4-8',
        type: 'true_false',
        text: 'Khối lượng mol của nguyên tử và phân tử có cùng đơn vị. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Cả hai đều có đơn vị là g/mol.'
      },
      {
        id: 'q4-9',
        type: 'mcq',
        text: 'Số mol của 11,2 lít khí $H_2$ (đkc) là:',
        options: [
          'A. 0,5 mol.',
          'B. 1 mol.',
          'C. 0,25 mol.',
          'D. 2 mol.'
        ],
        correctAnswer: 'A',
        explanation: '$n = V / 24,79 \\approx 11,2 / 24,79 \\approx 0,45$ mol (lấy xấp xỉ 0,5 nếu dùng 22,4 L/mol cũ, ở điều kiện chuẩn 24,79 L/mol thì là 11,2/24,79 $\\approx$ 0,45).'
      },
      {
        id: 'q4-10',
        type: 'short_answer',
        text: 'Đơn vị của khối lượng mol là gì?',
        correctAnswer: 'g/mol',
        explanation: 'Khối lượng mol được tính bằng gam trên một mol.'
      },
      {
        id: 'q4-11',
        type: 'mcq',
        text: 'Khí nào sau đây nhẹ hơn không khí?',
        options: [
          'A. $Cl_2$.',
          'B. $CO_2$.',
          'C. $H_2$.',
          'D. $SO_2$.'
        ],
        correctAnswer: 'C',
        explanation: '$H_2$ có $M = 2 < 29$ (M không khí).'
      },
      {
        id: 'q4-12',
        type: 'true_false',
        text: '1 mol nguyên tử sắt có khối lượng là 56g. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Khối lượng mol nguyên tử sắt là 56 g/mol.'
      },
      {
        id: 'q4-13',
        type: 'mcq',
        text: 'Số nguyên tử có trong 0,5 mol nguyên tử $Cu$ là:',
        options: [
          'A. $3,011 \\times 10^{23}$.',
          'B. $6,022 \\times 10^{23}$.',
          'C. $1,505 \\times 10^{23}$.',
          'D. $12,044 \\times 10^{23}$.'
        ],
        correctAnswer: 'A',
        explanation: '$0,5 \\times 6,022 \\times 10^{23} = 3,011 \\times 10^{23}$.'
      },
      {
        id: 'q4-14',
        type: 'essay',
        text: 'Tại sao cần phải có khái niệm mol trong hóa học?',
        correctAnswer: 'Vì số lượng nguyên tử, phân tử là rất lớn, mol giúp chúng ta đếm chúng một cách dễ dàng hơn.',
        explanation: 'Mol là đơn vị trung gian giúp chuyển đổi giữa số lượng hạt vi mô cực lớn sang khối lượng hoặc thể tích có thể đo lường được.'
      },
      {
        id: 'q4-15',
        type: 'short_answer',
        text: 'Thể tích mol chất khí ở điều kiện chuẩn (25°C, 1 bar) là bao nhiêu?',
        correctAnswer: '24,79 lít.',
        explanation: 'Ở điều kiện chuẩn, 1 mol chất khí bất kỳ chiếm thể tích 24,79 lít.'
      },
      {
        id: 'q4-16',
        type: 'true_false',
        text: 'Khối lượng mol của $H_2O$ là 18 g/mol. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: '$M_{H_2O} = 1 \\times 2 + 16 = 18$ g/mol.'
      },
      {
        id: 'q4-17',
        type: 'mcq',
        text: 'Số mol của 3,011 $\\times 10^{23}$ phân tử $O_2$ là:',
        options: [
          'A. 0,5 mol.',
          'B. 1 mol.',
          'C. 2 mol.',
          'D. 0,25 mol.'
        ],
        correctAnswer: 'A',
        explanation: '$n = N / N_A = 3,011 \\times 10^{23} / 6,022 \\times 10^{23} = 0,5$ mol.'
      },
      {
        id: 'q4-18',
        type: 'short_answer',
        text: 'Nêu ý nghĩa của tỉ khối chất khí.',
        correctAnswer: 'Cho biết khí này nặng hay nhẹ hơn khí kia bao nhiêu lần.',
        explanation: 'Tỉ khối giúp so sánh khối lượng mol của hai chất khí.'
      },
      {
        id: 'q4-19',
        type: 'true_false',
        text: '1 mol nguyên tử $O$ và 1 mol phân tử $O_2$ có khối lượng bằng nhau. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: '1 mol nguyên tử $O$ có khối lượng 16g, 1 mol phân tử $O_2$ có khối lượng 32g.'
      },
      {
        id: 'q4-20',
        type: 'mcq',
        text: 'Khối lượng của 2 mol $H_2SO_4$ là:',
        options: [
          'A. 98g.',
          'B. 196g.',
          'C. 49g.',
          'D. 294g.'
        ],
        correctAnswer: 'B',
        explanation: '$M_{H_2SO_4} = 98$ g/mol. $m = 2 \\times 98 = 196$g.'
      }
    ]
  },
  {
    id: 'topic-5',
    title: 'Chủ đề 5: Tính theo phương trình hoá học',
    knowledge: [
      {
        section: 'I. Chất thiếu và chất dư',
        points: [
          'Chất tham gia phản ứng nào hết trước được gọi là chất thiếu.',
          'Chất tham gia phản ứng nào vẫn còn lại sau phản ứng gọi là chất dư.'
        ]
      },
      {
        section: 'II. Hiệu suất phản ứng',
        points: [
          'Hiệu suất phản ứng (H%) = (Lượng sản phẩm thực tế / Lượng sản phẩm lí thuyết) × 100%.',
          'Lượng lí thuyết được tính toán dựa trên phương trình hóa học giả sử phản ứng xảy ra hoàn toàn (100%).'
        ]
      }
    ],
    questions: [
      {
        id: 'q5-1',
        type: 'true_false',
        text: 'Một phản ứng hoàn toàn khi tất cả các chất tham gia đều phản ứng hết. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Một phản ứng hoàn toàn khi có ÍT NHẤT một chất tham gia phản ứng hết. Các chất khác có thể dư.'
      },
      {
        id: 'q5-2',
        type: 'essay',
        text: 'Nêu các bước cơ bản để tính toán theo phương trình hóa học.',
        correctAnswer: '1. Viết PTHH. 2. Tính số mol chất đã biết. 3. Dựa vào PTHH tìm số mol chất cần tìm. 4. Chuyển đổi số mol thành khối lượng hoặc thể tích.',
        explanation: 'Đây là 4 bước tiêu chuẩn để giải các bài toán tính theo phương trình hóa học.'
      },
      {
        id: 'q5-3',
        type: 'mcq',
        text: 'Cho phản ứng: $Mg + 2HCl \\rightarrow MgCl_2 + H_2$. Nếu dùng 0,1 mol $Mg$, số mol $H_2$ thu được là:',
        options: [
          'A. 0,1 mol.',
          'B. 0,2 mol.',
          'C. 0,05 mol.',
          'D. 0,3 mol.'
        ],
        correctAnswer: 'A',
        explanation: 'Theo phương trình, $n_{H_2} = n_{Mg} = 0,1$ mol.'
      },
      {
        id: 'q5-4',
        type: 'true_false',
        text: 'Hiệu suất phản ứng luôn nhỏ hơn 100%. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Trong thực tế, phản ứng không bao giờ xảy ra hoàn toàn 100% do hao hụt hoặc phản ứng phụ.'
      },
      {
        id: 'q5-5',
        type: 'short_answer',
        text: 'Công thức tính hiệu suất phản ứng là gì?',
        correctAnswer: '$H\\% = \\frac{m_{tt}}{m_{lt}} \\times 100\\%$',
        explanation: 'Hiệu suất phản ứng bằng khối lượng sản phẩm thực tế chia khối lượng sản phẩm lý thuyết nhân 100%.'
      },
      {
        id: 'q5-6',
        type: 'mcq',
        text: 'Cho phản ứng: $2Al + 6HCl \\rightarrow 2AlCl_3 + 3H_2$. Nếu có 0,2 mol $Al$ phản ứng, số mol $HCl$ cần dùng là:',
        options: [
          'A. 0,2 mol.',
          'B. 0,4 mol.',
          'C. 0,6 mol.',
          'D. 0,3 mol.'
        ],
        correctAnswer: 'C',
        explanation: '$n_{HCl} = 3 \\times n_{Al} = 3 \\times 0,2 = 0,6$ mol.'
      },
      {
        id: 'q5-7',
        type: 'mcq',
        text: 'Phản ứng nào sau đây cần dùng chất xúc tác?',
        options: [
          'A. Phản ứng giữa acid và base.',
          'B. Phản ứng phân hủy $KClO_3$ điều chế $O_2$.',
          'C. Phản ứng đốt cháy cồn.',
          'D. Phản ứng giữa sắt và lưu huỳnh.'
        ],
        correctAnswer: 'B',
        explanation: 'Phản ứng phân hủy $KClO_3$ cần $MnO_2$ làm xúc tác.'
      },
      {
        id: 'q5-8',
        type: 'true_false',
        text: 'Chất dư là chất tham gia phản ứng còn lại sau khi phản ứng kết thúc. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Đúng, chất dư là chất không phản ứng hết.'
      },
      {
        id: 'q5-9',
        type: 'mcq',
        text: 'Cho 2,4g $Mg$ tác dụng với $HCl$ dư. Thể tích $H_2$ (đkc) thu được là:',
        options: [
          'A. 2,479 lít.',
          'B. 4,958 lít.',
          'C. 1,2395 lít.',
          'D. 3,7185 lít.'
        ],
        correctAnswer: 'A',
        explanation: '$n_{Mg} = 2,4 / 24 = 0,1$ mol. $n_{H_2} = n_{Mg} = 0,1$ mol. $V_{H_2} = 0,1 \\times 24,79 = 2,479$ lít.'
      },
      {
        id: 'q5-10',
        type: 'short_answer',
        text: 'Tại sao cần phải tính toán theo phương trình hóa học?',
        correctAnswer: 'Để biết lượng chất cần dùng và lượng sản phẩm thu được.',
        explanation: 'Tính toán theo phương trình giúp xác định lượng chất cần thiết và dự đoán sản phẩm.'
      },
      {
        id: 'q5-11',
        type: 'mcq',
        text: 'Nếu hiệu suất phản ứng là 80%, lượng sản phẩm thực tế thu được so với lý thuyết là:',
        options: [
          'A. Bằng nhau.',
          'B. Ít hơn.',
          'C. Nhiều hơn.',
          'D. Không xác định được.'
        ],
        correctAnswer: 'B',
        explanation: 'Hiệu suất < 100% nghĩa là thực tế thu được ít hơn lý thuyết.'
      },
      {
        id: 'q5-12',
        type: 'true_false',
        text: 'Lượng chất tham gia phản ứng luôn bằng lượng sản phẩm. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Khối lượng được bảo toàn, nhưng số mol chất tham gia và sản phẩm có thể khác nhau.'
      },
      {
        id: 'q5-13',
        type: 'mcq',
        text: 'Cho phản ứng: $C + O_2 \\rightarrow CO_2$. Nếu đốt cháy 1 mol $C$, số mol $O_2$ cần dùng là:',
        options: [
          'A. 0,5 mol.',
          'B. 1 mol.',
          'C. 2 mol.',
          'D. 1,5 mol.'
        ],
        correctAnswer: 'B',
        explanation: 'Theo phương trình, $n_{O_2} = n_C = 1$ mol.'
      },
      {
        id: 'q5-14',
        type: 'essay',
        text: 'Phân tích tầm quan trọng của việc xác định chất thiếu và chất dư trong phản ứng hóa học.',
        correctAnswer: 'Giúp tính toán chính xác lượng sản phẩm dựa trên chất thiếu, tránh lãng phí chất dư.',
        explanation: 'Xác định chất thiếu là quan trọng vì lượng sản phẩm được tính theo chất thiếu.'
      },
      {
        id: 'q5-15',
        type: 'short_answer',
        text: 'Lượng sản phẩm lý thuyết là gì?',
        correctAnswer: 'Lượng sản phẩm tính theo phương trình hóa học giả sử phản ứng xảy ra hoàn toàn.',
        explanation: 'Lượng lý thuyết là lượng tối đa có thể thu được nếu phản ứng hoàn toàn.'
      },
      {
        id: 'q5-16',
        type: 'true_false',
        text: 'Phản ứng không hoàn toàn là phản ứng có hiệu suất 100%. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Phản ứng không hoàn toàn có hiệu suất < 100%.'
      },
      {
        id: 'q5-17',
        type: 'mcq',
        text: 'Cho phản ứng: $2H_2 + O_2 \\rightarrow 2H_2O$. Nếu có 4 mol $H_2$ và 1 mol $O_2$, chất nào dư?',
        options: [
          'A. $H_2$.',
          'B. $O_2$.',
          'C. Cả hai đều hết.',
          'D. Không xác định được.'
        ],
        correctAnswer: 'A',
        explanation: 'Tỉ lệ phản ứng là 2:1. Cần 2 mol $H_2$ cho 1 mol $O_2$. Có 4 mol $H_2$ nên $H_2$ dư.'
      },
      {
        id: 'q5-18',
        type: 'short_answer',
        text: 'Nêu một ứng dụng của việc tính toán theo phương trình hóa học trong công nghiệp.',
        correctAnswer: 'Tính toán lượng nguyên liệu cần thiết để sản xuất một lượng sản phẩm nhất định.',
        explanation: 'Giúp tối ưu hóa quy trình sản xuất và tiết kiệm chi phí.'
      },
      {
        id: 'q5-19',
        type: 'true_false',
        text: 'Trong phản ứng hóa học, chất xúc tác không bị tiêu hao. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Chất xúc tác làm tăng tốc độ phản ứng nhưng không bị tiêu hao.'
      },
      {
        id: 'q5-20',
        type: 'mcq',
        text: 'Cho phản ứng: $CaCO_3 \\rightarrow CaO + CO_2$. Nếu nung 0,5 mol $CaCO_3$, số mol $CaO$ thu được là:',
        options: [
          'A. 0,5 mol.',
          'B. 1 mol.',
          'C. 0,25 mol.',
          'D. 0,75 mol.'
        ],
        correctAnswer: 'A',
        explanation: 'Theo phương trình, $n_{CaO} = n_{CaCO_3} = 0,5$ mol.'
      }
    ]
  },
  {
    id: 'topic-6',
    title: 'Chủ đề 6: Nồng độ dung dịch',
    knowledge: [
      {
        section: 'I. Dung dịch và Độ tan',
        points: [
          'Dung dịch là hỗn hợp đồng nhất của chất tan và dung môi.',
          'Độ tan (S) là số gam tối đa chất đó hoà tan trong 100 gam nước để tạo thành dung dịch bão hoà ở một nhiệt độ, áp suất xác định.'
        ]
      },
      {
        section: 'II. Nồng độ dung dịch',
        points: [
          'Nồng độ phần trăm ($C\\%$) = $\\frac{m_{ct}}{m_{dd}} \\times 100\\%$.',
          'Nồng độ mol ($C_M$) = $\\frac{n}{V_{dd}}$ (mol/L hoặc M).'
        ]
      }
    ],
    questions: [
      {
        id: 'q6-1',
        type: 'mcq',
        text: 'Nồng độ phần trăm là nồng độ cho biết:',
        options: [
          'A. Số gam chất tan có trong 100 gam dung dịch.',
          'B. Số gam chất tan có trong 100 gam dung dịch bão hoà.',
          'C. Số gam chất tan có trong 100 gam nước.',
          'D. Số gam chất tan có trong 1 lít dung dịch.'
        ],
        correctAnswer: 'A',
        explanation: 'Nồng độ phần trăm ($C\\%$) cho biết số gam chất tan có trong 100 gam dung dịch.'
      },
      {
        id: 'q6-2',
        type: 'mcq',
        text: 'Nồng độ mol/lít của dung dịch là',
        options: [
          'A. Số gam chất tan trong 1 lít dung dịch.',
          'B. Số gam chất tan trong 1 lít dung môi.',
          'C. Số mol chất tan trong 1 lít dung dịch.',
          'D. Số mol chất tan trong 1 lít dung môi.'
        ],
        correctAnswer: 'C',
        explanation: 'Nồng độ mol ($C_M$) là số mol chất tan có trong 1 lít dung dịch.'
      },
      {
        id: 'q6-3',
        type: 'true_false',
        text: 'Dung dịch bão hòa là dung dịch không thể hòa tan thêm chất tan ở nhiệt độ xác định. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Dung dịch bão hòa đã đạt giới hạn hòa tan chất tan ở nhiệt độ đó.'
      },
      {
        id: 'q6-4',
        type: 'short_answer',
        text: 'Công thức tính nồng độ phần trăm là gì?',
        correctAnswer: '$C\\% = \\frac{m_{ct}}{m_{dd}} \\times 100\\%$',
        explanation: 'Nồng độ phần trăm bằng khối lượng chất tan chia khối lượng dung dịch nhân 100%.'
      },
      {
        id: 'q6-5',
        type: 'mcq',
        text: 'Hòa tan 10g $NaCl$ vào 90g nước, nồng độ phần trăm của dung dịch là:',
        options: [
          'A. 10%.',
          'B. 9%.',
          'C. 11,1%.',
          'D. 5%.'
        ],
        correctAnswer: 'A',
        explanation: '$C\\% = 10 / (10+90) \\times 100\\% = 10\\%$.'
      },
      {
        id: 'q6-6',
        type: 'true_false',
        text: 'Nồng độ mol phụ thuộc vào nhiệt độ. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Vì thể tích dung dịch thay đổi theo nhiệt độ nên nồng độ mol cũng thay đổi theo.'
      },
      {
        id: 'q6-7',
        type: 'mcq',
        text: 'Số mol $NaOH$ có trong 200ml dung dịch $NaOH$ 0,5M là:',
        options: [
          'A. 0,1 mol.',
          'B. 0,2 mol.',
          'C. 0,05 mol.',
          'D. 1 mol.'
        ],
        correctAnswer: 'A',
        explanation: '$n = C_M \\times V = 0,5 \\times 0,2 = 0,1$ mol.'
      },
      {
        id: 'q6-8',
        type: 'short_answer',
        text: 'Độ tan của một chất phụ thuộc vào yếu tố nào?',
        correctAnswer: 'Nhiệt độ và áp suất.',
        explanation: 'Độ tan thường thay đổi theo nhiệt độ và áp suất (đối với chất khí).'
      },
      {
        id: 'q6-9',
        type: 'mcq',
        text: 'Dung dịch chưa bão hòa là dung dịch:',
        options: [
          'A. Có thể hòa tan thêm chất tan.',
          'B. Không thể hòa tan thêm chất tan.',
          'C. Đã hòa tan tối đa chất tan.',
          'D. Có chất tan bị kết tủa.'
        ],
        correctAnswer: 'A',
        explanation: 'Dung dịch chưa bão hòa vẫn còn khả năng hòa tan thêm chất tan.'
      },
      {
        id: 'q6-10',
        type: 'true_false',
        text: 'Khối lượng dung dịch bằng khối lượng chất tan cộng khối lượng dung môi. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Khối lượng dung dịch là tổng khối lượng của chất tan và dung môi.'
      },
      {
        id: 'q6-11',
        type: 'mcq',
        text: 'Để pha chế 100g dung dịch $NaCl$ 5%, khối lượng $NaCl$ cần dùng là:',
        options: [
          'A. 5g.',
          'B. 10g.',
          'C. 2,5g.',
          'D. 50g.'
        ],
        correctAnswer: 'A',
        explanation: '$m_{ct} = C\\% \\times m_{dd} / 100\\% = 5 \\times 100 / 100 = 5$g.'
      },
      {
        id: 'q6-12',
        type: 'short_answer',
        text: 'Nêu ý nghĩa của nồng độ dung dịch.',
        correctAnswer: 'Cho biết lượng chất tan có trong một lượng dung dịch nhất định.',
        explanation: 'Nồng độ dung dịch giúp xác định thành phần định lượng của dung dịch.'
      },
      {
        id: 'q6-13',
        type: 'mcq',
        text: 'Nếu tăng nhiệt độ, độ tan của hầu hết các chất rắn trong nước sẽ:',
        options: [
          'A. Tăng.',
          'B. Giảm.',
          'C. Không đổi.',
          'D. Tăng rồi giảm.'
        ],
        correctAnswer: 'A',
        explanation: 'Độ tan của hầu hết các chất rắn tăng khi nhiệt độ tăng.'
      },
      {
        id: 'q6-14',
        type: 'essay',
        text: 'Phân tích sự khác biệt giữa dung dịch bão hòa và dung dịch chưa bão hòa.',
        correctAnswer: 'Dung dịch bão hòa đã hòa tan tối đa chất tan, dung dịch chưa bão hòa có thể hòa tan thêm.',
        explanation: 'Sự khác biệt chính là khả năng hòa tan thêm chất tan ở cùng điều kiện.'
      },
      {
        id: 'q6-15',
        type: 'true_false',
        text: 'Nồng độ phần trăm không phụ thuộc vào nhiệt độ. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Vì khối lượng không thay đổi theo nhiệt độ nên nồng độ phần trăm không đổi.'
      },
      {
        id: 'q6-16',
        type: 'mcq',
        text: 'Số mol $H_2SO_4$ có trong 500ml dung dịch 2M là:',
        options: [
          'A. 0,5 mol.',
          'B. 1 mol.',
          'C. 2 mol.',
          'D. 0,25 mol.'
        ],
        correctAnswer: 'B',
        explanation: '$n = C_M \\times V = 2 \\times 0,5 = 1$ mol.'
      },
      {
        id: 'q6-17',
        type: 'short_answer',
        text: 'Đơn vị của nồng độ mol là gì?',
        correctAnswer: 'mol/lít (M).',
        explanation: 'Nồng độ mol được tính bằng số mol chất tan trên một lít dung dịch.'
      },
      {
        id: 'q6-18',
        type: 'true_false',
        text: 'Dung dịch là hỗn hợp không đồng nhất. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Dung dịch là hỗn hợp đồng nhất.'
      },
      {
        id: 'q6-19',
        type: 'mcq',
        text: 'Hòa tan 20g $NaOH$ vào nước để được 500ml dung dịch. Nồng độ mol của dung dịch là:',
        options: [
          'A. 0,5M.',
          'B. 1M.',
          'C. 2M.',
          'D. 0,1M.'
        ],
        correctAnswer: 'B',
        explanation: '$n_{NaOH} = 20 / 40 = 0,5$ mol. $C_M = 0,5 / 0,5 = 1$M.'
      },
      {
        id: 'q6-20',
        type: 'mcq',
        text: 'Dung dịch nào sau đây có nồng độ cao nhất?',
        options: [
          'A. 10g $NaCl$ trong 100g nước.',
          'B. 5g $NaCl$ trong 100g nước.',
          'C. 20g $NaCl$ trong 100g nước.',
          'D. 1g $NaCl$ trong 100g nước.'
        ],
        correctAnswer: 'C',
        explanation: 'Cùng lượng dung môi, dung dịch có nhiều chất tan hơn sẽ có nồng độ cao hơn.'
      }
    ]
  },
  {
    id: 'topic-7',
    title: 'Chủ đề 7: Tốc độ phản ứng và chất xúc tác',
    knowledge: [
      {
        section: 'I. Tốc độ phản ứng',
        points: [
          'Tốc độ phản ứng là đại lượng chỉ mức độ nhanh hay chậm của một phản ứng hoá học.'
        ]
      },
      {
        section: 'II. Các yếu tố ảnh hưởng',
        points: [
          'Nồng độ: Tăng nồng độ chất phản ứng -> tốc độ tăng.',
          'Nhiệt độ: Tăng nhiệt độ -> tốc độ tăng.',
          'Diện tích tiếp xúc: Tăng diện tích tiếp xúc (nghiền nhỏ) -> tốc độ tăng.',
          'Chất xúc tác: Làm tăng tốc độ phản ứng nhưng không bị tiêu hao sau phản ứng.'
        ]
      }
    ],
    questions: [
      {
        id: 'q7-1',
        type: 'mcq',
        text: 'Yếu tố nào sau đây không ảnh hưởng đến tốc độ phản ứng?',
        options: [
          'A. Nồng độ chất phản ứng.',
          'B. Chất xúc tác.',
          'C. Nồng độ sản phẩm.',
          'D. Nhiệt độ.'
        ],
        correctAnswer: 'C',
        explanation: 'Nồng độ sản phẩm không phải là yếu tố chính ảnh hưởng đến tốc độ phản ứng thuận trong các yếu tố cơ bản được học.'
      },
      {
        id: 'q7-2',
        type: 'true_false',
        text: 'Chất xúc tác bị biến đổi về lượng và chất sau khi phản ứng kết thúc. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Chất xúc tác làm tăng tốc độ phản ứng nhưng vẫn được bảo toàn về chất và lượng khi kết thúc phản ứng.'
      },
      {
        id: 'q7-3',
        type: 'mcq',
        text: 'Để phản ứng xảy ra nhanh hơn, người ta thường:',
        options: [
          'A. Giảm nhiệt độ.',
          'B. Giảm diện tích tiếp xúc.',
          'C. Tăng nhiệt độ.',
          'D. Giảm nồng độ chất phản ứng.'
        ],
        correctAnswer: 'C',
        explanation: 'Tăng nhiệt độ làm các phân tử chuyển động nhanh hơn, va chạm nhiều hơn, làm tăng tốc độ phản ứng.'
      },
      {
        id: 'q7-4',
        type: 'true_false',
        text: 'Nghiền nhỏ chất rắn giúp tăng diện tích tiếp xúc, từ đó tăng tốc độ phản ứng. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Diện tích tiếp xúc càng lớn, số va chạm giữa các chất càng nhiều, tốc độ phản ứng tăng.'
      },
      {
        id: 'q7-5',
        type: 'short_answer',
        text: 'Chất xúc tác là gì?',
        correctAnswer: 'Là chất làm tăng tốc độ phản ứng nhưng không bị tiêu hao sau phản ứng.',
        explanation: 'Chất xúc tác giúp phản ứng xảy ra nhanh hơn mà không bị mất đi.'
      },
      {
        id: 'q7-6',
        type: 'mcq',
        text: 'Khi tăng nồng độ chất phản ứng, tốc độ phản ứng sẽ:',
        options: [
          'A. Tăng.',
          'B. Giảm.',
          'C. Không đổi.',
          'D. Tăng rồi giảm.'
        ],
        correctAnswer: 'A',
        explanation: 'Tăng nồng độ làm tăng số va chạm giữa các phân tử, làm tăng tốc độ phản ứng.'
      },
      {
        id: 'q7-7',
        type: 'true_false',
        text: 'Mọi phản ứng hóa học đều xảy ra với tốc độ như nhau. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Mỗi phản ứng hóa học có tốc độ khác nhau tùy thuộc vào bản chất chất phản ứng và các yếu tố ảnh hưởng.'
      },
      {
        id: 'q7-8',
        type: 'mcq',
        text: 'Yếu tố nào sau đây giúp tăng tốc độ phản ứng khi nung đá vôi?',
        options: [
          'A. Tăng nhiệt độ.',
          'B. Giảm nhiệt độ.',
          'C. Giảm nồng độ.',
          'D. Không dùng chất xúc tác.'
        ],
        correctAnswer: 'A',
        explanation: 'Tăng nhiệt độ giúp phản ứng phân hủy đá vôi xảy ra nhanh hơn.'
      },
      {
        id: 'q7-9',
        type: 'short_answer',
        text: 'Nêu một ví dụ về chất xúc tác trong cơ thể người.',
        correctAnswer: 'Enzyme.',
        explanation: 'Enzyme là các chất xúc tác sinh học giúp các phản ứng trong cơ thể xảy ra nhanh chóng.'
      },
      {
        id: 'q7-10',
        type: 'mcq',
        text: 'Để bảo quản thực phẩm lâu hơn, người ta thường:',
        options: [
          'A. Tăng nhiệt độ.',
          'B. Giảm nhiệt độ (để tủ lạnh).',
          'C. Tăng diện tích tiếp xúc.',
          'D. Thêm chất xúc tác.'
        ],
        correctAnswer: 'B',
        explanation: 'Giảm nhiệt độ làm giảm tốc độ các phản ứng phân hủy thực phẩm.'
      },
      {
        id: 'q7-11',
        type: 'true_false',
        text: 'Tốc độ phản ứng là đại lượng chỉ mức độ nhanh hay chậm của phản ứng. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Đúng, đây là định nghĩa của tốc độ phản ứng.'
      },
      {
        id: 'q7-12',
        type: 'mcq',
        text: 'Phản ứng giữa sắt và dung dịch acid sẽ xảy ra nhanh hơn nếu:',
        options: [
          'A. Dùng sắt dạng bột thay vì sắt miếng.',
          'B. Giảm nhiệt độ.',
          'C. Giảm nồng độ acid.',
          'D. Dùng sắt miếng thay vì sắt bột.'
        ],
        correctAnswer: 'A',
        explanation: 'Sắt dạng bột có diện tích tiếp xúc lớn hơn sắt miếng, làm tăng tốc độ phản ứng.'
      },
      {
        id: 'q7-13',
        type: 'short_answer',
        text: 'Tại sao khi đốt củi, người ta thường chẻ nhỏ củi?',
        correctAnswer: 'Để tăng diện tích tiếp xúc giữa củi và oxygen, giúp củi cháy nhanh hơn.',
        explanation: 'Chẻ nhỏ củi làm tăng diện tích tiếp xúc, giúp phản ứng cháy xảy ra nhanh và mạnh hơn.'
      },
      {
        id: 'q7-14',
        type: 'essay',
        text: 'Phân tích các yếu tố ảnh hưởng đến tốc độ phản ứng và ứng dụng trong đời sống.',
        correctAnswer: 'Nồng độ, nhiệt độ, diện tích tiếp xúc, chất xúc tác. Ứng dụng: Bảo quản thực phẩm, nấu ăn, sản xuất công nghiệp.',
        explanation: 'Các yếu tố này giúp kiểm soát tốc độ phản ứng để phục vụ đời sống và sản xuất.'
      },
      {
        id: 'q7-15',
        type: 'true_false',
        text: 'Chất xúc tác làm thay đổi sản phẩm của phản ứng. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Chất xúc tác chỉ làm thay đổi tốc độ phản ứng, không làm thay đổi sản phẩm.'
      },
      {
        id: 'q7-16',
        type: 'mcq',
        text: 'Tăng nhiệt độ làm tốc độ phản ứng tăng vì:',
        options: [
          'A. Làm tăng số va chạm hiệu quả giữa các phân tử.',
          'B. Làm giảm số va chạm.',
          'C. Làm thay đổi chất phản ứng.',
          'D. Làm giảm năng lượng phân tử.'
        ],
        correctAnswer: 'A',
        explanation: 'Tăng nhiệt độ làm các phân tử chuyển động nhanh hơn, tăng số va chạm hiệu quả.'
      },
      {
        id: 'q7-17',
        type: 'short_answer',
        text: 'Nêu ý nghĩa của việc kiểm soát tốc độ phản ứng trong công nghiệp.',
        correctAnswer: 'Giúp tăng năng suất, tiết kiệm năng lượng và chi phí.',
        explanation: 'Kiểm soát tốc độ phản ứng giúp tối ưu hóa quy trình sản xuất.'
      },
      {
        id: 'q7-18',
        type: 'true_false',
        text: 'Phản ứng giữa các chất khí thường xảy ra chậm hơn phản ứng giữa các chất rắn. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Phản ứng giữa các chất khí thường xảy ra rất nhanh do các phân tử khí chuyển động tự do và va chạm dễ dàng.'
      },
      {
        id: 'q7-19',
        type: 'mcq',
        text: 'Yếu tố nào giúp tăng tốc độ phản ứng khi dùng chất xúc tác?',
        options: [
          'A. Làm tăng năng lượng các phân tử.',
          'B. Làm giảm năng lượng hoạt hóa của phản ứng.',
          'C. Làm tăng diện tích tiếp xúc.',
          'D. Làm tăng nồng độ chất phản ứng.'
        ],
        correctAnswer: 'B',
        explanation: 'Chất xúc tác làm giảm năng lượng hoạt hóa, giúp phản ứng xảy ra dễ dàng hơn.'
      },
      {
        id: 'q7-20',
        type: 'mcq',
        text: 'Phản ứng nào sau đây xảy ra nhanh nhất?',
        options: [
          'A. Phản ứng gỉ sắt.',
          'B. Phản ứng đốt cháy gas.',
          'C. Phản ứng tạo đá vôi trong hang động.',
          'D. Phản ứng quang hợp.'
        ],
        correctAnswer: 'B',
        explanation: 'Phản ứng đốt cháy là phản ứng xảy ra rất nhanh.'
      }
    ]
  },
  {
    id: 'topic-8',
    title: 'Chủ đề 8: Acid',
    knowledge: [
      {
        section: 'I. Khái niệm acid',
        points: [
          'Acid là những hợp chất trong phân tử có nguyên tử hydrogen liên kết với gốc acid.',
          'Khi tan trong nước, acid tạo ra ion $H^+$.'
        ]
      },
      {
        section: 'II. Tính chất hoá học',
        points: [
          'Làm đổi màu quỳ tím sang đỏ.',
          'Tác dụng với nhiều kim loại (trừ $Cu$, $Ag$, $Au$...) tạo muối và giải phóng khí $H_2$.',
          'Tác dụng với base tạo thành muối và nước (phản ứng trung hòa).'
        ]
      }
    ],
    questions: [
      {
        id: 'q8-1',
        type: 'mcq',
        text: 'Acid là những chất làm cho quỳ tím chuyển sang màu nào trong số các màu sau đây?',
        options: [
          'A. Xanh.',
          'B. Đỏ.',
          'C. Tím.',
          'D. Vàng.'
        ],
        correctAnswer: 'B',
        explanation: 'Dung dịch acid làm đổi màu quỳ tím sang đỏ.'
      },
      {
        id: 'q8-2',
        type: 'mcq',
        text: 'Chất nào sau đây không phản ứng với sắt?',
        options: [
          'A. $NaCl$.',
          'B. $CH_3COOH$.',
          'C. $H_2SO_4$.',
          'D. $HCl$.'
        ],
        correctAnswer: 'A',
        explanation: '$NaCl$ là muối, không phản ứng với sắt trong điều kiện thường. Các chất còn lại là acid, có thể phản ứng với sắt.'
      },
      {
        id: 'q8-3',
        type: 'true_false',
        text: 'Acid là hợp chất có nguyên tử hydrogen liên kết với gốc acid. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Đây là định nghĩa về thành phần phân tử của acid.'
      },
      {
        id: 'q8-4',
        type: 'mcq',
        text: 'Dung dịch acid làm phenolphthalein chuyển sang màu:',
        options: [
          'A. Hồng.',
          'B. Xanh.',
          'C. Không màu.',
          'D. Đỏ.'
        ],
        correctAnswer: 'C',
        explanation: 'Dung dịch acid không làm đổi màu phenolphthalein.'
      },
      {
        id: 'q8-5',
        type: 'short_answer',
        text: 'Nêu hiện tượng khi cho kẽm ($Zn$) vào dung dịch $HCl$.',
        correctAnswer: 'Kẽm tan dần, có bọt khí thoát ra.',
        explanation: 'Phản ứng: $Zn + 2HCl \\rightarrow ZnCl_2 + H_2 \\uparrow$.'
      },
      {
        id: 'q8-6',
        type: 'mcq',
        text: 'Acid nào sau đây có trong dịch vị dạ dày?',
        options: [
          'A. $H_2SO_4$.',
          'B. $HCl$.',
          'C. $HNO_3$.',
          'D. $CH_3COOH$.'
        ],
        correctAnswer: 'B',
        explanation: 'Dịch vị dạ dày chứa $HCl$ giúp tiêu hóa thức ăn.'
      },
      {
        id: 'q8-7',
        type: 'true_false',
        text: 'Tất cả các kim loại đều phản ứng với dung dịch acid tạo khí $H_2$. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Các kim loại đứng sau hydrogen trong dãy hoạt động hóa học (như $Cu$, $Ag$, $Au$...) không phản ứng với acid loãng tạo $H_2$.'
      },
      {
        id: 'q8-8',
        type: 'mcq',
        text: 'Phản ứng giữa acid và base tạo thành:',
        options: [
          'A. Muối và nước.',
          'B. Kim loại và nước.',
          'C. Oxide và nước.',
          'D. Muối và khí.'
        ],
        correctAnswer: 'A',
        explanation: 'Đây là phản ứng trung hòa tạo muối và nước.'
      },
      {
        id: 'q8-9',
        type: 'short_answer',
        text: 'Gốc acid của $H_2SO_4$ là gì?',
        correctAnswer: '$SO_4^{2-}$',
        explanation: 'Gốc acid tương ứng với $H_2SO_4$ là sulfate ($SO_4^{2-}$).'
      },
      {
        id: 'q8-10',
        type: 'mcq',
        text: 'Chất nào sau đây là acid?',
        options: [
          'A. $NaOH$.',
          'B. $NaCl$.',
          'C. $H_2SO_4$.',
          'D. $CaO$.'
        ],
        correctAnswer: 'C',
        explanation: '$H_2SO_4$ là một acid mạnh.'
      },
      {
        id: 'q8-11',
        type: 'true_false',
        text: 'Acid làm quỳ tím hóa xanh. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Acid làm quỳ tím hóa đỏ.'
      },
      {
        id: 'q8-12',
        type: 'mcq',
        text: 'Acid nào sau đây có trong giấm ăn?',
        options: [
          'A. $HCl$.',
          'B. $H_2SO_4$.',
          'C. $CH_3COOH$.',
          'D. $HNO_3$.'
        ],
        correctAnswer: 'C',
        explanation: 'Giấm ăn là dung dịch $CH_3COOH$ loãng.'
      },
      {
        id: 'q8-13',
        type: 'short_answer',
        text: 'Nêu tính chất hóa học chung của acid.',
        correctAnswer: 'Làm đổi màu quỳ tím, tác dụng với kim loại, tác dụng với base, tác dụng với oxide base.',
        explanation: 'Đây là các tính chất hóa học đặc trưng của acid.'
      },
      {
        id: 'q8-14',
        type: 'essay',
        text: 'Phân tích tại sao acid lại có tính chất hóa học chung.',
        correctAnswer: 'Vì trong dung dịch, các acid đều phân li tạo ra ion $H^+$.',
        explanation: 'Ion $H^+$ là nguyên nhân gây ra tính chất hóa học chung của acid.'
      },
      {
        id: 'q8-15',
        type: 'true_false',
        text: 'Phản ứng giữa $HCl$ và $NaOH$ là phản ứng trung hòa. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Phản ứng giữa acid và base là phản ứng trung hòa.'
      },
      {
        id: 'q8-16',
        type: 'mcq',
        text: 'Khí thoát ra khi cho $Fe$ tác dụng với $HCl$ là:',
        options: [
          'A. $O_2$.',
          'B. $CO_2$.',
          'C. $H_2$.',
          'D. $Cl_2$.'
        ],
        correctAnswer: 'C',
        explanation: '$Fe + 2HCl \\rightarrow FeCl_2 + H_2 \\uparrow$.'
      },
      {
        id: 'q8-17',
        type: 'short_answer',
        text: 'Gốc acid của $HCl$ là gì?',
        correctAnswer: '$Cl^-$',
        explanation: 'Gốc acid tương ứng với $HCl$ là chloride ($Cl^-$).'
      },
      {
        id: 'q8-18',
        type: 'true_false',
        text: 'Acid không tác dụng với oxide base. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Acid tác dụng với oxide base tạo muối và nước.'
      },
      {
        id: 'q8-19',
        type: 'mcq',
        text: 'Chất nào sau đây tác dụng với $HCl$ tạo khí?',
        options: [
          'A. $Cu$.',
          'B. $Zn$.',
          'C. $Ag$.',
          'D. $Au$.'
        ],
        correctAnswer: 'B',
        explanation: '$Zn$ đứng trước $H$ trong dãy hoạt động hóa học nên phản ứng với $HCl$ giải phóng $H_2$.'
      },
      {
        id: 'q8-20',
        type: 'mcq',
        text: 'Dung dịch acid nào sau đây được dùng trong ắc quy?',
        options: [
          'A. $HCl$.',
          'B. $H_2SO_4$.',
          'C. $HNO_3$.',
          'D. $CH_3COOH$.'
        ],
        correctAnswer: 'B',
        explanation: '$H_2SO_4$ loãng được dùng làm dung dịch điện li trong ắc quy chì.'
      }
    ]
  },
  {
    id: 'topic-9',
    title: 'Chủ đề 9: Base',
    knowledge: [
      {
        section: 'I. Khái niệm base',
        points: [
          'Base là hợp chất mà phân tử có một nguyên tử kim loại liên kết với một hay nhiều nhóm hydroxide ($OH^-$).',
          'Khi tan trong nước, phân tử base sẽ tạo ra ion $OH^-$.'
        ]
      },
      {
        section: 'II. Tính chất hoá học',
        points: [
          'Làm đổi màu quỳ tím thành xanh, phenolphthalein không màu thành hồng.',
          'Tác dụng với acid tạo thành muối và nước (phản ứng trung hoà).',
          'Base không tan bị nhiệt phân hủy thành oxide tương ứng và nước.'
        ]
      }
    ],
    questions: [
      {
        id: 'q9-1',
        type: 'mcq',
        text: 'Dung dịch nào sau đây làm đổi màu quỳ tím thành xanh?',
        options: [
          'A. Potassium hydroxide.',
          'B. Acetic acid.',
          'C. Nước.',
          'D. Sodium chloride.'
        ],
        correctAnswer: 'A',
        explanation: 'Potassium hydroxide ($KOH$) là một base (kiềm) nên làm quỳ tím hóa xanh.'
      },
      {
        id: 'q9-2',
        type: 'short_answer',
        text: 'Phản ứng giữa acid và base được gọi là phản ứng gì?',
        correctAnswer: 'Phản ứng trung hòa',
        explanation: 'Phản ứng giữa acid và base tạo ra muối và nước được gọi là phản ứng trung hòa.'
      },
      {
        id: 'q9-3',
        type: 'true_false',
        text: 'Base tan được gọi là kiềm. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Các base tan trong nước được gọi là kiềm.'
      },
      {
        id: 'q9-4',
        type: 'mcq',
        text: 'Dung dịch base làm phenolphthalein chuyển sang màu:',
        options: [
          'A. Hồng.',
          'B. Xanh.',
          'C. Không màu.',
          'D. Đỏ.'
        ],
        correctAnswer: 'A',
        explanation: 'Dung dịch base làm phenolphthalein không màu chuyển sang màu hồng.'
      },
      {
        id: 'q9-5',
        type: 'short_answer',
        text: 'Nêu hiện tượng khi nung nóng $Cu(OH)_2$.',
        correctAnswer: 'Chất rắn chuyển từ màu xanh sang màu đen.',
        explanation: '$Cu(OH)_2 \\rightarrow CuO$ (đen) $+ H_2O$.'
      },
      {
        id: 'q9-6',
        type: 'mcq',
        text: 'Base nào sau đây không tan trong nước?',
        options: [
          'A. $NaOH$.',
          'B. $KOH$.',
          'C. $Cu(OH)_2$.',
          'D. $Ba(OH)_2$.'
        ],
        correctAnswer: 'C',
        explanation: '$Cu(OH)_2$ là base không tan.'
      },
      {
        id: 'q9-7',
        type: 'true_false',
        text: 'Base tác dụng với oxide acid tạo muối và nước. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Base tác dụng với oxide acid tạo muối và nước.'
      },
      {
        id: 'q9-8',
        type: 'mcq',
        text: 'Công thức của Sodium hydroxide là:',
        options: [
          'A. $NaOH$.',
          'B. $KOH$.',
          'C. $Ca(OH)_2$.',
          'D. $Mg(OH)_2$.'
        ],
        correctAnswer: 'A',
        explanation: 'Sodium hydroxide có công thức là $NaOH$.'
      },
      {
        id: 'q9-9',
        type: 'short_answer',
        text: 'Nêu tính chất hóa học chung của base.',
        correctAnswer: 'Làm đổi màu quỳ tím, tác dụng với acid, tác dụng với oxide acid, base không tan bị nhiệt phân.',
        explanation: 'Đây là các tính chất hóa học đặc trưng của base.'
      },
      {
        id: 'q9-10',
        type: 'mcq',
        text: 'Chất nào sau đây là base?',
        options: [
          'A. $HCl$.',
          'B. $NaCl$.',
          'C. $NaOH$.',
          'D. $CaO$.'
        ],
        correctAnswer: 'C',
        explanation: '$NaOH$ là một base mạnh.'
      },
      {
        id: 'q9-11',
        type: 'true_false',
        text: 'Base làm quỳ tím hóa đỏ. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Base làm quỳ tím hóa xanh.'
      },
      {
        id: 'q9-12',
        type: 'mcq',
        text: 'Base nào sau đây được dùng trong công nghiệp sản xuất xà phòng?',
        options: [
          'A. $HCl$.',
          'B. $NaOH$.',
          'C. $HNO_3$.',
          'D. $CH_3COOH$.'
        ],
        correctAnswer: 'B',
        explanation: '$NaOH$ được dùng phổ biến trong sản xuất xà phòng.'
      },
      {
        id: 'q9-13',
        type: 'short_answer',
        text: 'Nêu hiện tượng khi cho $NaOH$ vào dung dịch $CuCl_2$.',
        correctAnswer: 'Xuất hiện kết tủa màu xanh lam.',
        explanation: '$2NaOH + CuCl_2 \\rightarrow Cu(OH)_2 \\downarrow \\text{(xanh lam)} + 2NaCl$.'
      },
      {
        id: 'q9-14',
        type: 'essay',
        text: 'Phân tích tại sao base lại có tính chất hóa học chung.',
        correctAnswer: 'Vì trong dung dịch, các base đều phân li tạo ra ion $OH^-$.',
        explanation: 'Ion $OH^-$ là nguyên nhân gây ra tính chất hóa học chung của base.'
      },
      {
        id: 'q9-15',
        type: 'true_false',
        text: 'Phản ứng giữa $KOH$ và $HCl$ là phản ứng trung hòa. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Phản ứng giữa acid và base là phản ứng trung hòa.'
      },
      {
        id: 'q9-16',
        type: 'mcq',
        text: 'Chất rắn nào sau đây có màu xanh lam?',
        options: [
          'A. $CuO$.',
          'B. $Fe(OH)_3$.',
          'C. $Cu(OH)_2$.',
          'D. $Fe_2O_3$.'
        ],
        correctAnswer: 'C',
        explanation: '$Cu(OH)_2$ là chất rắn màu xanh lam.'
      },
      {
        id: 'q9-17',
        type: 'short_answer',
        text: 'Gốc hydroxide của base là gì?',
        correctAnswer: '$OH^-$',
        explanation: 'Nhóm hydroxide ($OH^-$) là thành phần đặc trưng của base.'
      },
      {
        id: 'q9-18',
        type: 'true_false',
        text: 'Base tan không tác dụng với oxide acid. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Base tan tác dụng với oxide acid tạo muối và nước.'
      },
      {
        id: 'q9-19',
        type: 'mcq',
        text: 'Chất nào sau đây tác dụng với $NaOH$ tạo kết tủa?',
        options: [
          'A. $NaCl$.',
          'B. $FeCl_3$.',
          'C. $K_2SO_4$.',
          'D. $NaNO_3$.'
        ],
        correctAnswer: 'B',
        explanation: '$FeCl_3$ tác dụng với $NaOH$ tạo kết tủa $Fe(OH)_3$.'
      },
      {
        id: 'q9-20',
        type: 'mcq',
        text: 'Base nào sau đây được dùng để làm khô khí?',
        options: [
          'A. $NaOH$.',
          'B. $KOH$.',
          'C. $Ca(OH)_2$.',
          'D. $Mg(OH)_2$.'
        ],
        correctAnswer: 'A',
        explanation: '$NaOH$ rắn có khả năng hút ẩm mạnh nên được dùng để làm khô khí.'
      }
    ]
  },
  {
    id: 'topic-10',
    title: 'Chủ đề 10: Thang pH',
    knowledge: [
      {
        section: 'I. Thang pH',
        points: [
          'Thang pH là một tập hợp các con số có giá trị từ 1 – 14.',
          'pH < 7: môi trường acid; pH = 7: môi trường trung tính; pH > 7: môi trường base.'
        ]
      },
      {
        section: 'II. Ý nghĩa của pH',
        points: [
          'pH của môi trường có ảnh hưởng đến đời sống của con người và các loài động, thực vật.',
          'Dạ dày có pH < 7 (tính acid mạnh) giúp tiêu hóa thức ăn.'
        ]
      }
    ],
    questions: [
      {
        id: 'q10-1',
        type: 'mcq',
        text: 'Nếu pH < 7 thì dung dịch có môi trường:',
        options: [
          'A. Acid.',
          'B. Base.',
          'C. Muối.',
          'D. Trung tính.'
        ],
        correctAnswer: 'A',
        explanation: 'Theo thang pH, dung dịch có pH < 7 có môi trường acid.'
      },
      {
        id: 'q10-2',
        type: 'true_false',
        text: 'Dung dịch $NaOH$ có pH nhỏ hơn 7. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: '$NaOH$ là một base mạnh nên dung dịch của nó có pH > 7.'
      },
      {
        id: 'q10-3',
        type: 'mcq',
        text: 'Dung dịch có pH = 7 là dung dịch:',
        options: [
          'A. Acid.',
          'B. Base.',
          'C. Trung tính.',
          'D. Muối.'
        ],
        correctAnswer: 'C',
        explanation: 'Dung dịch có pH = 7 là dung dịch trung tính (ví dụ: nước tinh khiết).'
      },
      {
        id: 'q10-4',
        type: 'true_false',
        text: 'Thang pH có giá trị từ 1 đến 14. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Thang pH thông dụng có giá trị từ 1 đến 14.'
      },
      {
        id: 'q10-5',
        type: 'short_answer',
        text: 'Dạ dày người có pH khoảng bao nhiêu?',
        correctAnswer: 'pH < 7 (tính acid).',
        explanation: 'Dạ dày có pH < 7 giúp tiêu hóa thức ăn.'
      },
      {
        id: 'q10-6',
        type: 'mcq',
        text: 'Dung dịch nào sau đây có pH > 7?',
        options: [
          'A. $HCl$.',
          'B. $H_2SO_4$.',
          'C. $KOH$.',
          'D. $NaCl$.'
        ],
        correctAnswer: 'C',
        explanation: '$KOH$ là một base nên dung dịch có pH > 7.'
      },
      {
        id: 'q10-7',
        type: 'true_false',
        text: 'pH càng nhỏ, tính acid càng mạnh. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'pH càng nhỏ, nồng độ ion $H^+$ càng lớn, tính acid càng mạnh.'
      },
      {
        id: 'q10-8',
        type: 'mcq',
        text: 'Dung dịch nào sau đây có pH = 7?',
        options: [
          'A. $HCl$.',
          'B. $NaOH$.',
          'C. $NaCl$.',
          'D. $H_2SO_4$.'
        ],
        correctAnswer: 'C',
        explanation: '$NaCl$ là muối trung tính, dung dịch có pH = 7.'
      },
      {
        id: 'q10-9',
        type: 'short_answer',
        text: 'Nêu ý nghĩa của pH trong đời sống.',
        correctAnswer: 'Ảnh hưởng đến đời sống con người, động thực vật, tiêu hóa thức ăn.',
        explanation: 'pH đóng vai trò quan trọng trong nhiều quá trình sinh học và công nghiệp.'
      },
      {
        id: 'q10-10',
        type: 'mcq',
        text: 'Dung dịch acid mạnh có pH:',
        options: [
          'A. Gần bằng 7.',
          'B. Rất nhỏ (gần bằng 1).',
          'C. Rất lớn (gần bằng 14).',
          'D. Bằng 7.'
        ],
        correctAnswer: 'B',
        explanation: 'Acid mạnh có nồng độ ion $H^+$ cao nên pH rất nhỏ.'
      },
      {
        id: 'q10-11',
        type: 'true_false',
        text: 'Nước tinh khiết có pH bằng 7. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Nước tinh khiết là chất trung tính, pH bằng 7.'
      },
      {
        id: 'q10-12',
        type: 'mcq',
        text: 'Để đo pH của dung dịch, người ta thường dùng:',
        options: [
          'A. Quỳ tím.',
          'B. Phenolphthalein.',
          'C. Giấy chỉ thị pH hoặc máy đo pH.',
          'D. Cả A và B.'
        ],
        correctAnswer: 'C',
        explanation: 'Giấy chỉ thị pH hoặc máy đo pH cho kết quả chính xác hơn về giá trị pH.'
      },
      {
        id: 'q10-13',
        type: 'short_answer',
        text: 'Tại sao pH của đất lại quan trọng đối với cây trồng?',
        correctAnswer: 'Vì pH ảnh hưởng đến khả năng hấp thụ dinh dưỡng của cây.',
        explanation: 'Mỗi loại cây trồng thích hợp với một khoảng pH nhất định để phát triển tốt nhất.'
      },
      {
        id: 'q10-14',
        type: 'essay',
        text: 'Phân tích tầm quan trọng của việc kiểm soát pH trong nuôi trồng thủy sản.',
        correctAnswer: 'pH ảnh hưởng đến sức khỏe và sự phát triển của các loài thủy sản, cần duy trì trong khoảng thích hợp.',
        explanation: 'Kiểm soát pH giúp tạo môi trường sống tối ưu cho thủy sản.'
      },
      {
        id: 'q10-15',
        type: 'true_false',
        text: 'pH của dung dịch base mạnh có thể bằng 14. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Base rất mạnh có thể có pH gần bằng 14.'
      },
      {
        id: 'q10-16',
        type: 'mcq',
        text: 'Dung dịch nào sau đây có pH < 7?',
        options: [
          'A. $NaOH$.',
          'B. $HCl$.',
          'C. $NaCl$.',
          'D. $K_2SO_4$.'
        ],
        correctAnswer: 'B',
        explanation: '$HCl$ là acid nên có pH < 7.'
      },
      {
        id: 'q10-17',
        type: 'short_answer',
        text: 'pH của đất có thể được điều chỉnh bằng cách nào?',
        correctAnswer: 'Bón vôi (để tăng pH) hoặc bón phân acid (để giảm pH).',
        explanation: 'Việc bón vôi giúp giảm độ chua (tăng pH) của đất.'
      },
      {
        id: 'q10-18',
        type: 'true_false',
        text: 'pH của máu người là trung tính. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'pH của máu người hơi base (khoảng 7,35 - 7,45).'
      },
      {
        id: 'q10-19',
        type: 'mcq',
        text: 'Dung dịch nào sau đây có pH lớn nhất?',
        options: [
          'A. $HCl$ 0,1M.',
          'B. $HCl$ 0,01M.',
          'C. $NaOH$ 0,1M.',
          'D. $NaOH$ 0,01M.'
        ],
        correctAnswer: 'C',
        explanation: '$NaOH$ 0,1M là base mạnh nhất trong các chất trên nên có pH lớn nhất.'
      },
      {
        id: 'q10-20',
        type: 'mcq',
        text: 'Giá trị pH của dung dịch $HCl$ 0,1M là:',
        options: [
          'A. 1.',
          'B. 2.',
          'C. 7.',
          'D. 13.'
        ],
        correctAnswer: 'A',
        explanation: '$[H^+] = 0,1 = 10^{-1} \\rightarrow pH = 1$.'
      }
    ]
  },
  {
    id: 'topic-11',
    title: 'Chủ đề 11: Oxide',
    knowledge: [
      {
        section: 'I. Khái niệm oxide',
        points: [
          'Oxide là hợp chất gồm 2 nguyên tố, trong đó có nguyên tố oxygen.',
          'Công thức hóa học chung của oxide là $M_xO_y$.'
        ]
      },
      {
        section: 'II. Phân loại và Tính chất',
        points: [
          'Oxide base: Tác dụng với acid tạo muối và nước (VD: $CuO$, $Fe_2O_3$).',
          'Oxide acid: Tác dụng với base tạo muối và nước (VD: $CO_2$, $SO_2$).',
          'Oxide lưỡng tính: Tác dụng được với cả acid và base (VD: $Al_2O_3$, $ZnO$).',
          'Oxide trung tính: Không tác dụng với acid, base, nước (VD: $CO$, $NO$).'
        ]
      }
    ],
    questions: [
      {
        id: 'q11-1',
        type: 'mcq',
        text: 'Chất nào sau đây là oxide base?',
        options: [
          'A. $CO_2$.',
          'B. $CaO$.',
          'C. $SO_3$.',
          'D. $Ba(OH)_2$.'
        ],
        correctAnswer: 'B',
        explanation: '$CaO$ là oxide của kim loại $Ca$ và tương ứng với base $Ca(OH)_2$ nên nó là oxide base.'
      },
      {
        id: 'q11-2',
        type: 'mcq',
        text: 'Chất nào sau đây là oxide lưỡng tính?',
        options: [
          'A. $Fe_2O_3$.',
          'B. $CaO$.',
          'C. $SO_3$.',
          'D. $Al_2O_3$.'
        ],
        correctAnswer: 'D',
        explanation: '$Al_2O_3$ là oxide lưỡng tính vì nó có thể tác dụng với cả dung dịch acid và dung dịch base.'
      },
      {
        id: 'q11-3',
        type: 'true_false',
        text: 'Oxide acid thường là oxide của phi kim. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Oxide acid thường là oxide của phi kim và tương ứng với một acid.'
      },
      {
        id: 'q11-4',
        type: 'mcq',
        text: 'Oxide nào sau đây là oxide trung tính?',
        options: [
          'A. $CO$.',
          'B. $CO_2$.',
          'C. $SO_2$.',
          'D. $CaO$.'
        ],
        correctAnswer: 'A',
        explanation: '$CO$ là oxide trung tính, không tác dụng với acid, base hay nước.'
      },
      {
        id: 'q11-5',
        type: 'short_answer',
        text: 'Nêu định nghĩa oxide.',
        correctAnswer: 'Oxide là hợp chất gồm 2 nguyên tố, trong đó có nguyên tố oxygen.',
        explanation: 'Oxide là hợp chất nhị phân của oxygen với một nguyên tố khác.'
      },
      {
        id: 'q11-6',
        type: 'mcq',
        text: 'Oxide nào sau đây tác dụng với nước tạo thành acid?',
        options: [
          'A. $CaO$.',
          'B. $Na_2O$.',
          'C. $SO_3$.',
          'D. $CuO$.'
        ],
        correctAnswer: 'C',
        explanation: '$SO_3 + H_2O \\rightarrow H_2SO_4$.'
      },
      {
        id: 'q11-7',
        type: 'true_false',
        text: 'Oxide base tác dụng với acid tạo muối và nước. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Đây là tính chất hóa học đặc trưng của oxide base.'
      },
      {
        id: 'q11-8',
        type: 'mcq',
        text: 'Công thức hóa học của Sulfur dioxide là:',
        options: [
          'A. $SO_3$.',
          'B. $SO_2$.',
          'C. $S_2O$.',
          'D. $SO$.'
        ],
        correctAnswer: 'B',
        explanation: 'Sulfur dioxide có công thức là $SO_2$.'
      },
      {
        id: 'q11-9',
        type: 'short_answer',
        text: 'Nêu một ví dụ về oxide base.',
        correctAnswer: '$CaO$.',
        explanation: '$CaO$ (vôi sống) là một oxide base điển hình.'
      },
      {
        id: 'q11-10',
        type: 'mcq',
        text: 'Oxide nào sau đây tác dụng với nước tạo thành base?',
        options: [
          'A. $CO_2$.',
          'B. $Na_2O$.',
          'C. $SO_2$.',
          'D. $P_2O_5$.'
        ],
        correctAnswer: 'B',
        explanation: '$Na_2O + H_2O \\rightarrow 2NaOH$.'
      },
      {
        id: 'q11-11',
        type: 'true_false',
        text: 'Oxide lưỡng tính chỉ tác dụng với acid. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Oxide lưỡng tính tác dụng được với cả acid và base.'
      },
      {
        id: 'q11-12',
        type: 'mcq',
        text: 'Oxide nào sau đây là chất khí ở điều kiện thường?',
        options: [
          'A. $CaO$.',
          'B. $Fe_2O_3$.',
          'C. $CO_2$.',
          'D. $Al_2O_3$.'
        ],
        correctAnswer: 'C',
        explanation: '$CO_2$ là chất khí ở điều kiện thường.'
      },
      {
        id: 'q11-13',
        type: 'short_answer',
        text: 'Tại sao $CO$ được gọi là oxide trung tính?',
        correctAnswer: 'Vì nó không tác dụng với acid, base hay nước.',
        explanation: 'Oxide trung tính không có tính acid hay base.'
      },
      {
        id: 'q11-14',
        type: 'essay',
        text: 'Phân tích các loại oxide và tính chất hóa học tương ứng.',
        correctAnswer: 'Oxide base (tác dụng acid), oxide acid (tác dụng base), oxide lưỡng tính (tác dụng cả hai), oxide trung tính (không tác dụng).',
        explanation: 'Việc phân loại oxide dựa trên tính chất hóa học giúp dễ dàng dự đoán phản ứng.'
      },
      {
        id: 'q11-15',
        type: 'true_false',
        text: 'Oxide acid tác dụng với nước tạo thành base. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Oxide acid tác dụng với nước tạo thành acid.'
      },
      {
        id: 'q11-16',
        type: 'mcq',
        text: 'Chất nào sau đây tác dụng với $NaOH$ tạo muối và nước?',
        options: [
          'A. $CaO$.',
          'B. $CO_2$.',
          'C. $Na_2O$.',
          'D. $CuO$.'
        ],
        correctAnswer: 'B',
        explanation: '$CO_2$ là oxide acid nên tác dụng với base $NaOH$.'
      },
      {
        id: 'q11-17',
        type: 'short_answer',
        text: 'Nêu hiện tượng khi cho $CaO$ vào nước.',
        correctAnswer: 'Phản ứng tỏa nhiệt mạnh, $CaO$ tan dần tạo thành dung dịch $Ca(OH)_2$.',
        explanation: '$CaO + H_2O \\rightarrow Ca(OH)_2$.'
      },
      {
        id: 'q11-18',
        type: 'true_false',
        text: 'Oxide của kim loại luôn là oxide base. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Một số oxide kim loại là oxide lưỡng tính (như $Al_2O_3$, $ZnO$) hoặc oxide acid (như $Mn_2O_7$).'
      },
      {
        id: 'q11-19',
        type: 'mcq',
        text: 'Oxide nào sau đây là oxide acid?',
        options: [
          'A. $MgO$.',
          'B. $SO_2$.',
          'C. $Na_2O$.',
          'D. $CuO$.'
        ],
        correctAnswer: 'B',
        explanation: '$SO_2$ là oxide acid.'
      },
      {
        id: 'q11-20',
        type: 'mcq',
        text: 'Công thức của Iron(III) oxide là:',
        options: [
          'A. $FeO$.',
          'B. $Fe_2O_3$.',
          'C. $Fe_3O_4$.',
          'D. $Fe(OH)_3$.'
        ],
        correctAnswer: 'B',
        explanation: 'Iron(III) oxide có công thức là $Fe_2O_3$.'
      }
    ]
  },
  {
    id: 'topic-12',
    title: 'Chủ đề 12: Muối',
    knowledge: [
      {
        section: 'I. Khái niệm muối',
        points: [
          'Muối là hợp chất được tạo ra khi thay thế ion $H^+$ trong acid bằng ion kim loại hoặc ion ammonium ($NH_4^+$).'
        ]
      },
      {
        section: 'II. Tính chất hoá học',
        points: [
          'Tác dụng với kim loại: Kim loại mạnh đẩy kim loại yếu ra khỏi dung dịch muối.',
          'Tác dụng với acid: Tạo ra muối mới và acid mới.',
          'Tác dụng với base: Tạo ra muối mới và base mới.',
          'Tác dụng với muối: Tạo ra hai muối mới (điều kiện có chất kết tủa).'
        ]
      }
    ],
    questions: [
      {
        id: 'q12-1',
        type: 'mcq',
        text: 'Dung dịch muối nào sau đây tác dụng với dung dịch $NaOH$ tạo ra kết tủa?',
        options: [
          'A. $FeCl_3$.',
          'B. $BaCl_2$.',
          'C. $NaNO_3$.',
          'D. $K_2SO_4$.'
        ],
        correctAnswer: 'A',
        explanation: '$FeCl_3 + 3NaOH \\rightarrow Fe(OH)_3 \\downarrow \\text{(nâu đỏ)} + 3NaCl$.'
      },
      {
        id: 'q12-2',
        type: 'essay',
        text: 'Điều kiện để phản ứng giữa hai dung dịch muối xảy ra là gì?',
        correctAnswer: 'Sản phẩm tạo thành phải có ít nhất một chất không tan (chất kết tủa).',
        explanation: 'Phản ứng trao đổi ion trong dung dịch chỉ xảy ra khi tạo thành chất kết tủa, chất khí hoặc chất điện li yếu (như nước).'
      },
      {
        id: 'q12-3',
        type: 'true_false',
        text: 'Muối ăn có công thức là $KCl$. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Muối ăn có công thức là $NaCl$.'
      },
      {
        id: 'q12-4',
        type: 'mcq',
        text: 'Phản ứng giữa muối và acid tạo thành:',
        options: [
          'A. Muối mới và acid mới.',
          'B. Muối mới và base mới.',
          'C. Muối mới và oxide mới.',
          'D. Muối mới và kim loại mới.'
        ],
        correctAnswer: 'A',
        explanation: 'Phản ứng giữa muối và acid thường tạo ra muối mới và acid mới (điều kiện: sản phẩm có chất kết tủa hoặc chất khí).'
      },
      {
        id: 'q12-5',
        type: 'short_answer',
        text: 'Nêu điều kiện để phản ứng giữa muối và muối xảy ra.',
        correctAnswer: 'Hai muối tham gia đều tan, sản phẩm phải có ít nhất một muối không tan.',
        explanation: 'Phản ứng trao đổi giữa hai muối cần tạo ra ít nhất một chất kết tủa.'
      },
      {
        id: 'q12-6',
        type: 'mcq',
        text: 'Chất nào sau đây là muối không tan?',
        options: [
          'A. $NaCl$.',
          'B. $Na_2SO_4$.',
          'C. $BaSO_4$.',
          'D. $KNO_3$.'
        ],
        correctAnswer: 'C',
        explanation: '$BaSO_4$ là muối không tan trong nước.'
      },
      {
        id: 'q12-7',
        type: 'true_false',
        text: 'Tất cả các muối đều tan trong nước. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Nhiều muối không tan trong nước, ví dụ như $BaSO_4$, $AgCl$, $CaCO_3$.'
      },
      {
        id: 'q12-8',
        type: 'mcq',
        text: 'Phản ứng giữa muối và kim loại tạo thành:',
        options: [
          'A. Muối mới và kim loại mới.',
          'B. Muối mới và acid mới.',
          'C. Muối mới và base mới.',
          'D. Muối mới và oxide mới.'
        ],
        correctAnswer: 'A',
        explanation: 'Kim loại mạnh đẩy kim loại yếu ra khỏi dung dịch muối.'
      },
      {
        id: 'q12-9',
        type: 'short_answer',
        text: 'Gốc acid của $Na_2SO_4$ là gì?',
        correctAnswer: '$SO_4^{2-}$',
        explanation: 'Gốc acid tương ứng với $Na_2SO_4$ là sulfate ($SO_4^{2-}$).'
      },
      {
        id: 'q12-10',
        type: 'mcq',
        text: 'Chất nào sau đây tác dụng với $AgNO_3$ tạo kết tủa trắng?',
        options: [
          'A. $NaCl$.',
          'B. $Na_2SO_4$.',
          'C. $NaNO_3$.',
          'D. $Na_2CO_3$.'
        ],
        correctAnswer: 'A',
        explanation: '$NaCl + AgNO_3 \\rightarrow AgCl \\downarrow \\text{(trắng)} + NaNO_3$.'
      },
      {
        id: 'q12-11',
        type: 'true_false',
        text: 'Muối $CaCO_3$ bị nhiệt phân tạo $CaO$ và $CO_2$. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: '$CaCO_3 \\xrightarrow{t^o} CaO + CO_2$.'
      },
      {
        id: 'q12-12',
        type: 'mcq',
        text: 'Công thức của Copper(II) sulfate là:',
        options: [
          'A. $CuSO_4$.',
          'B. $CuSO_3$.',
          'C. $Cu_2SO_4$.',
          'D. $CuS$.'
        ],
        correctAnswer: 'A',
        explanation: 'Copper(II) sulfate có công thức là $CuSO_4$.'
      },
      {
        id: 'q12-13',
        type: 'short_answer',
        text: 'Nêu một ứng dụng của muối $NaCl$ trong đời sống.',
        correctAnswer: 'Làm gia vị, bảo quản thực phẩm.',
        explanation: '$NaCl$ là gia vị thiết yếu và dùng để bảo quản thực phẩm.'
      },
      {
        id: 'q12-14',
        type: 'essay',
        text: 'Phân tích các phương pháp điều chế muối.',
        correctAnswer: 'Acid + base, acid + oxide base, acid + kim loại, muối + muối, muối + acid.',
        explanation: 'Có nhiều cách để điều chế muối tùy thuộc vào loại muối cần điều chế.'
      },
      {
        id: 'q12-15',
        type: 'true_false',
        text: 'Phản ứng giữa $Fe$ và $CuSO_4$ là phản ứng thế. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Đây là phản ứng thế kim loại.'
      },
      {
        id: 'q12-16',
        type: 'mcq',
        text: 'Muối nào sau đây dùng làm phân bón?',
        options: [
          'A. $NaCl$.',
          'B. $NH_4NO_3$.',
          'C. $BaSO_4$.',
          'D. $CaCO_3$.'
        ],
        correctAnswer: 'B',
        explanation: '$NH_4NO_3$ là một loại phân đạm.'
      },
      {
        id: 'q12-17',
        type: 'short_answer',
        text: 'Kết tủa của $AgCl$ có màu gì?',
        correctAnswer: 'Trắng.',
        explanation: '$AgCl$ là kết tủa màu trắng.'
      },
      {
        id: 'q12-18',
        type: 'true_false',
        text: 'Muối $Na_2CO_3$ tác dụng với $HCl$ tạo khí $CO_2$. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: '$Na_2CO_3 + 2HCl \\rightarrow 2NaCl + H_2O + CO_2 \\uparrow$.'
      },
      {
        id: 'q12-19',
        type: 'mcq',
        text: 'Chất nào sau đây tác dụng với $BaCl_2$ tạo kết tủa trắng?',
        options: [
          'A. $NaCl$.',
          'B. $Na_2SO_4$.',
          'C. $NaNO_3$.',
          'D. $Na_3PO_4$.'
        ],
        correctAnswer: 'B',
        explanation: '$BaCl_2 + Na_2SO_4 \\rightarrow BaSO_4 \\downarrow \\text{(trắng)} + 2NaCl$.'
      },
      {
        id: 'q12-20',
        type: 'mcq',
        text: 'Công thức của Calcium carbonate là:',
        options: [
          'A. $CaO$.',
          'B. $Ca(OH)_2$.',
          'C. $CaCO_3$.',
          'D. $CaCl_2$.'
        ],
        correctAnswer: 'C',
        explanation: 'Calcium carbonate có công thức là $CaCO_3$.'
      }
    ]
  },
  {
    id: 'topic-13',
    title: 'Chủ đề 13: Phân bón hoá học',
    knowledge: [
      {
        section: 'I. Vai trò của phân bón',
        points: [
          'Phân bón hoá học là hợp chất chứa các nguyên tố dinh dưỡng được dùng để bổ sung cho cây trồng.',
          'Gồm 3 loại nguyên tố dinh dưỡng: đa lượng ($N$, $P$, $K$), trung lượng ($Ca$, $Mg$, $S$) và vi lượng ($Fe$, $Cu$, $Mn$...).'
        ]
      },
      {
        section: 'II. Các loại phân bón chính',
        points: [
          'Phân đạm: Cung cấp Nitrogen (N), giúp cây phát triển nhanh, tăng năng suất.',
          'Phân lân: Cung cấp Phosphorus (P), thúc đẩy ra rễ, tạo nhánh, phân cành.',
          'Phân kali: Cung cấp Potassium (K), thúc đẩy tạo chất đường, xơ, tăng sức chống rét, sâu bệnh.',
          'Phân N-P-K: Phân hỗn hợp chứa cả 3 nguyên tố N, P, K.'
        ]
      }
    ],
    questions: [
      {
        id: 'q13-1',
        type: 'mcq',
        text: 'Chất nào sau đây trong phân đạm, cung cấp nguyên tố đa lượng cho cây trồng?',
        options: [
          'A. $NaCl$.',
          'B. $NaNO_3$.',
          'C. $Na_2SO_4$.',
          'D. $CaSO_4$.'
        ],
        correctAnswer: 'B',
        explanation: '$NaNO_3$ (Sodium nitrate) là một loại phân đạm cung cấp nguyên tố Nitrogen ($N$).'
      },
      {
        id: 'q13-2',
        type: 'mcq',
        text: 'Loại phân bón nào sau đây cung cấp cho cây trồng cả ba thành phần dinh dưỡng: nitrogen, phosphorus và potassium?',
        options: [
          'A. Phân đạm.',
          'B. Phân kali.',
          'C. Phân NPK.',
          'D. Phân lân.'
        ],
        correctAnswer: 'C',
        explanation: 'Phân NPK là phân hỗn hợp chứa cả 3 nguyên tố đa lượng N, P, K.'
      },
      {
        id: 'q13-3',
        type: 'true_false',
        text: 'Phân đạm cung cấp nguyên tố Phosphorus (P) cho cây. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Phân đạm cung cấp nguyên tố Nitrogen (N).'
      },
      {
        id: 'q13-4',
        type: 'mcq',
        text: 'Nguyên tố dinh dưỡng nào sau đây có trong phân kali?',
        options: [
          'A. Nitrogen.',
          'B. Phosphorus.',
          'C. Potassium.',
          'D. Calcium.'
        ],
        correctAnswer: 'C',
        explanation: 'Phân kali cung cấp nguyên tố Potassium (K).'
      },
      {
        id: 'q13-5',
        type: 'short_answer',
        text: 'Phân lân cung cấp nguyên tố nào cho cây trồng?',
        correctAnswer: 'Phosphorus (P).',
        explanation: 'Phân lân cung cấp nguyên tố Phosphorus (P), giúp cây phát triển rễ và ra hoa.'
      },
      {
        id: 'q13-6',
        type: 'mcq',
        text: 'Phân bón nào sau đây giúp cây tăng khả năng chống chịu sâu bệnh?',
        options: [
          'A. Phân đạm.',
          'B. Phân lân.',
          'C. Phân kali.',
          'D. Phân vi lượng.'
        ],
        correctAnswer: 'C',
        explanation: 'Phân kali giúp cây tăng sức chống chịu với sâu bệnh và điều kiện thời tiết khắc nghiệt.'
      },
      {
        id: 'q13-7',
        type: 'true_false',
        text: 'Phân bón hóa học chỉ bao gồm các nguyên tố đa lượng. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Phân bón hóa học bao gồm cả nguyên tố đa lượng, trung lượng và vi lượng.'
      },
      {
        id: 'q13-8',
        type: 'mcq',
        text: 'Nguyên tố dinh dưỡng nào sau đây là nguyên tố vi lượng?',
        options: [
          'A. Nitrogen.',
          'B. Phosphorus.',
          'C. Potassium.',
          'D. Iron (Fe).'
        ],
        correctAnswer: 'D',
        explanation: 'Iron (Fe) là một nguyên tố vi lượng cần thiết cho cây trồng.'
      },
      {
        id: 'q13-9',
        type: 'short_answer',
        text: 'Nêu ý nghĩa của việc sử dụng phân bón hóa học.',
        correctAnswer: 'Bổ sung dinh dưỡng cho cây trồng, tăng năng suất và chất lượng nông sản.',
        explanation: 'Phân bón giúp cung cấp các nguyên tố cần thiết mà đất có thể bị thiếu hụt.'
      },
      {
        id: 'q13-10',
        type: 'mcq',
        text: 'Phân đạm giúp cây trồng:',
        options: [
          'A. Phát triển rễ.',
          'B. Phát triển thân, lá.',
          'C. Tăng sức chống chịu.',
          'D. Ra hoa, kết quả.'
        ],
        correctAnswer: 'B',
        explanation: 'Phân đạm giúp cây phát triển mạnh về thân và lá.'
      },
      {
        id: 'q13-11',
        type: 'true_false',
        text: 'Lạm dụng phân bón hóa học có thể gây ô nhiễm môi trường. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Sử dụng quá mức phân bón hóa học có thể gây ô nhiễm nguồn nước và đất.'
      },
      {
        id: 'q13-12',
        type: 'mcq',
        text: 'Phân lân thường được dùng để:',
        options: [
          'A. Thúc đẩy ra rễ, tạo nhánh.',
          'B. Phát triển thân, lá.',
          'C. Tăng sức chống chịu.',
          'D. Làm đất tơi xốp.'
        ],
        correctAnswer: 'A',
        explanation: 'Phân lân thúc đẩy quá trình ra rễ và tạo nhánh cho cây.'
      },
      {
        id: 'q13-13',
        type: 'short_answer',
        text: 'Nêu một nguyên tố trung lượng trong phân bón.',
        correctAnswer: 'Calcium (Ca) hoặc Magnesium (Mg) hoặc Sulfur (S).',
        explanation: 'Đây là các nguyên tố trung lượng cần thiết cho cây trồng.'
      },
      {
        id: 'q13-14',
        type: 'essay',
        text: 'Phân tích ưu điểm và nhược điểm của phân bón hóa học.',
        correctAnswer: 'Ưu điểm: Cung cấp nhanh dinh dưỡng, tăng năng suất. Nhược điểm: Có thể làm thoái hóa đất, ô nhiễm môi trường nếu dùng quá mức.',
        explanation: 'Cần sử dụng phân bón hóa học hợp lý để tận dụng ưu điểm và hạn chế nhược điểm.'
      },
      {
        id: 'q13-15',
        type: 'true_false',
        text: 'Phân kali giúp cây phát triển thân lá nhanh. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Sai',
        explanation: 'Phân đạm mới giúp cây phát triển thân lá nhanh.'
      },
      {
        id: 'q13-16',
        type: 'mcq',
        text: 'Nguyên tố Nitrogen (N) trong phân bón có vai trò:',
        options: [
          'A. Thúc đẩy ra rễ.',
          'B. Giúp cây phát triển thân, lá.',
          'C. Tăng sức chống chịu.',
          'D. Tạo chất đường.'
        ],
        correctAnswer: 'B',
        explanation: 'Nitrogen (N) giúp cây phát triển mạnh về thân và lá.'
      },
      {
        id: 'q13-17',
        type: 'short_answer',
        text: 'Tại sao cần phải bón phân hợp lý?',
        correctAnswer: 'Để đạt hiệu quả cao nhất, tiết kiệm chi phí và bảo vệ môi trường.',
        explanation: 'Bón phân hợp lý giúp cây hấp thụ tốt nhất và tránh lãng phí.'
      },
      {
        id: 'q13-18',
        type: 'true_false',
        text: 'Phân bón vi lượng chỉ cần một lượng rất nhỏ. (Đúng hay Sai?)',
        options: ['Đúng', 'Sai'],
        correctAnswer: 'Đúng',
        explanation: 'Cây chỉ cần một lượng rất nhỏ các nguyên tố vi lượng để phát triển.'
      },
      {
        id: 'q13-19',
        type: 'mcq',
        text: 'Phân bón nào sau đây thường có dạng hạt?',
        options: [
          'A. Phân đạm.',
          'B. Phân lân.',
          'C. Phân NPK.',
          'D. Tất cả các loại trên.'
        ],
        correctAnswer: 'D',
        explanation: 'Nhiều loại phân bón hóa học được sản xuất dưới dạng hạt để dễ bón.'
      },
      {
        id: 'q13-20',
        type: 'mcq',
        text: 'Phân bón hóa học được sản xuất từ:',
        options: [
          'A. Chất thải động vật.',
          'B. Các quá trình hóa học công nghiệp.',
          'C. Rác thải hữu cơ.',
          'D. Lá cây khô.'
        ],
        correctAnswer: 'B',
        explanation: 'Phân bón hóa học được sản xuất thông qua các quá trình hóa học công nghiệp.'
      }
    ]
  }
];
