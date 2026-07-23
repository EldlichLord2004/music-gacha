const SHEET_ID = '12xgJn7NBzxhPbih5lGhBGx44nLy8zPFiB5QpFKbCQlU';

export const fetchSongs = async () => {
  try {
    // 1. Thêm Cache Buster để luôn lấy dữ liệu mới nhất từ Drive sau khi bạn sửa
    const cacheBuster = new Date().getTime();
    const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&t=${cacheBuster}`;

    const response = await fetch(CSV_URL);
    const text = await response.text();

    // 2. Sử dụng trình giải mã CSV chuyên nghiệp (xử lý dấu phẩy trong ngoặc kép)
    const rows = parseCSV(text);

    // Bỏ qua dòng tiêu đề (hàng đầu tiên)
    const dataRows = rows.slice(1);

    return dataRows.map((columns) => {
      // Mapping chính xác theo thứ tự cột bạn đã cung cấp:
      // 0: STT, 1: Jap, 2: Eng, 3: Voice, 4: Arranger, 5: Composer, 6: Lyricist, 7: Meaning, 8: YT Link
      
      const rawLink = (columns[8] || '').trim();
      const video = getVideoSourceInfo(rawLink);

      return {
        nameJap: columns[1] || '',
        nameEng: columns[2] || '',
        voice: columns[3] || '',
        arranger: columns[4] || '',
        composer: columns[5] || '',
        lyricist: columns[6] || '',
        meaning: columns[7] || '', // Meaning giờ đây đã an toàn, không bị nhảy cột
        videoPlatform: video.platform,
        videoId: video.id,
        thumbnail: video.thumbnail || ''
      };
    }).filter(song => song.nameEng !== ""); // Loại bỏ hàng trống

  } catch (error) {
    console.error("Lỗi đồng bộ Google Sheets:", error);
    return [];
  }
};

/**
 * Hàm phân tách CSV chuyên nghiệp
 * Xử lý chính xác các ô dữ liệu chứa dấu phẩy (,) và dấu ngoặc kép (")
 */
function parseCSV(text) {
  const result = [];
  let currentCell = '';
  let inQuotes = false;
  let currentRow = [];

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      // Xử lý dấu ngoặc kép kép (escaped quotes: "")
      currentCell += '"';
      i++;
    } else if (char === '"') {
      // Đảo trạng thái đang ở trong hoặc ngoài dấu ngoặc kép
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      // Gặp dấu phẩy ngăn cột (chỉ khi không nằm trong dấu ngoặc kép)
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      // Gặp dấu xuống dòng (kết thúc một hàng)
      if (currentCell || currentRow.length > 0) {
        currentRow.push(currentCell.trim());
        result.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
      if (char === '\r' && nextChar === '\n') i++; // Bỏ qua \n nếu là \r\n
    } else {
      currentCell += char;
    }
  }
  // Thêm hàng cuối cùng nếu còn dữ liệu
  if (currentRow.length > 0 || currentCell) {
    currentRow.push(currentCell.trim());
    result.push(currentRow);
  }
  return result;
}

function getVideoSourceInfo(url) {
  if (!url) return { platform: null, id: null, thumbnail: null };

  const youtubeId = getYoutubeId(url);
  if (youtubeId) {
    return {
      platform: 'youtube',
      id: youtubeId,
      thumbnail: `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`
    };
  }

  const nicoId = getNiconicoId(url);
  if (nicoId) {
    return {
      platform: 'niconico',
      id: nicoId,
      thumbnail: ''
    };
  }

  return { platform: null, id: null, thumbnail: null };
}

function getYoutubeId(url) {
  if (!url) return null;
  const regExp = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([A-Za-z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

function getNiconicoId(url) {
  if (!url) return null;
  const regexes = [
    /(?:nicovideo\.jp\/watch\/|nico\.ms\/)(sm\d+)/,
    /(?:nicovideo\.jp\/watch\/|nico\.ms\/)(nm\d+)/
  ];

  for (const regex of regexes) {
    const match = url.match(regex);
    if (match) return match[1];
  }

  return null;
}