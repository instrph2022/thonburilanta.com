interface CustomWindow extends Window {
  dataLayer?: Record<string, unknown>[];
}

export const trackEvent = (eventName: string, params?: Record<string, unknown>) => {
  if (typeof window !== "undefined") {
    const customWindow = window as unknown as CustomWindow;
    const dataLayer = customWindow.dataLayer || [];
    dataLayer.push({
      event: eventName,
      ...params,
    });
    customWindow.dataLayer = dataLayer;
  }
};
