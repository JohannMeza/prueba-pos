export class ComponentsUtil {
  /**
   * 
   * @param {Int} number 
   * @returns retorna un numero con dos numeros despues del punto decimal
   */
  static formatMoney = (number) => {
    return parseFloat(number || 0).toFixed(2)
  } 
}