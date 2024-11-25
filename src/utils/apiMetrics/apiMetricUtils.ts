export const xRequestId = 'x-request-id';
export const createReqIdUtil = (reqId: string) => {
  // Extract reqId from the provided data (assuming it's inside the object)
  // Use a default if reqId is missing

  // Function to generate the start ID
  const getStartId = () => {
    return `start-${reqId}`;
  };

  // Function to generate the end ID
  const getEndId = () => {
    return `end-${reqId}`;
  };
  const getMeasureId = () => {
    return `measure-${reqId}`;
  };
  const startMark = () => {
    performance.mark(getStartId());
  };
  const endMark = () => {
    performance.mark(getEndId());
  };

  const getDuration = () => {
    try {
      const data = performance.measure(getMeasureId(), getStartId(), getEndId());
      return data;
    } catch (error) {
      console.error('Error measuring performance:', error);
      return null;
    }
  };
  const clearMarks = () => {
    performance.clearMarks(getStartId());
    performance.clearMarks(getEndId());
    performance.clearMeasures(getMeasureId());
  };

  // Return the two functions
  return {
    startMark,
    endMark,
    getDuration,
    clearMarks,
  };
};

export const calculateJsonSize = (data: any): number => {
  if (data) {
    const jsonString = typeof data === 'string' ? data : JSON.stringify(data);

    // Use TextEncoder to get accurate byte length, considering UTF-8 encoding
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(jsonString);

    return encodedData.length; // Returns size in bytes
  }

  return 0; // If no data, size is 0
};
