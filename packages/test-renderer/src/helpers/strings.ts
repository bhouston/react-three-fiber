export const lowerCaseFirstLetter = (str: string): string => `${str.charAt(0).toLowerCase()}${str.slice(1)}`

export const toEventHandlerName = (eventName: string): string =>
  `on${eventName.charAt(0).toUpperCase()}${eventName.slice(1)}`
