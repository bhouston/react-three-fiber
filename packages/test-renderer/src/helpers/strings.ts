/**
 * @requires str.length > 0
 * @ensures first: result.startsWith(str.charAt(0).toLowerCase())
 * @ensures rest: result.endsWith(str.slice(1))
 */
export const lowerCaseFirstLetter = (str: string): string => `${str.charAt(0).toLowerCase()}${str.slice(1)}`

/**
 * @ensures handler: result.startsWith('on')
 * @ensures rest: result.endsWith(eventName.slice(1))
 */
export const toEventHandlerName = (eventName: string): string =>
  `on${eventName.charAt(0).toUpperCase()}${eventName.slice(1)}`
