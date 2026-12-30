/**
 * @ensures repository: result.startsWith('https://github.com/pmndrs/react-three-fiber/')
 * @ensures page: result.endsWith('/' + name + '.md')
 */
export function gitHubUrl(name: string): string {
  return `https://github.com/pmndrs/react-three-fiber/blob/master/packages/eslint-plugin/docs/rules/${name}.md`
}
