import httpClient from "@/shared/api/httpClient.js";

const API_PREFIX = '/api/receiving-service/asns/2';
// const API_PREFIX = '/api/receiving-service/asns';

/**
 * @param {Object} params
 * @param {number} [params.page=0]
 * @param {number} [params.size=10]
 * @param {string} [params.sort]          - например, 'arrivalTimeline.expected,desc'
 * @param {string} [params.status]        - EXPECTED | ARRIVED | CLOSED | CANCELLED
 * @param {string} [params.vendor]        - имя поставщика
 * @param {string} [params.fromDate]      - ISO-дата
 * @param {string} [params.toDate]        - ISO-дата
 */

export const fetchAsns = async ({page = 0, size = 10, sort, status, vendor, fromDate, toDate} = {}) => {
  const normalizedFromDate = fromDate && fromDate.length === 10 ? `${fromDate}T00:00:00Z` : fromDate;
  const normalizedToDate = toDate && toDate.length === 10 ? `${toDate}T23:59:59Z` : toDate;

  const { data } = await httpClient.get(`${API_PREFIX}/search`, {
    params: { // параметры url
      page,
      size,
      ...(sort && { sort }),
      ...(status && { status }),
      ...(vendor && { vendor }),
      ...(normalizedFromDate && { from_date: normalizedFromDate }),
      ...(normalizedToDate && { to_date: normalizedToDate }),
    }
  });
  return data;
}