import dayjs from 'dayjs';

// 년월일시분
export const dateFormatToYYYYMMDDHHmm = (val) => dayjs(val).format('YYYY-MM-DD-HH:mm');
