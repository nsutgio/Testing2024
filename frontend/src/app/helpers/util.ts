
export class HelperService {

  public static set500Errors(err:any) {

    let errors = [];
    try {
      if(err.error.messages) {

        for(var x=0; x<err.error.fields.length; x++) {
          var field = err.error.fields[x];
          field = field.charAt(0).toUpperCase() + field.slice(1);

          errors.push(field + " " + err.error.messages[x])
        }
      }
    }catch (e) {}

    return errors;
  }

  public static set200Errors(err:any) {

    let errors = [];
    try {
      if(err.messages) {

        for(var x=0; x<err.messages.length; x++) {
          errors.push(err.messages[x])
        }
      }
    }catch (e) {}

    return errors;
  }


  public static years() {
    let year = new Date().getFullYear();
    year++; // advance 1 year

    let years: Array<any> = [];
    for(var x=0; x<9; x++) {
      years.push(year--);
    }

    return years
  }

  public static clearEnvVars() {

    for (var key in window.localStorage) {
      if (key.startsWith('env.')) {
        window.localStorage.removeItem(key);
      }
    }
  }

  public static getEnvVar(key:any, env:any) {
    let val = window.localStorage.getItem('env.'+key);

    if(val) { // check env already setup

      return val;

    } else {

      // setup env
      for (let entry of env) {
        for (let k in entry) {
          window.localStorage.setItem('env.'+k, entry[k]);
        }
      }

      return window.localStorage.getItem('env.'+key);
    }
  }

}
