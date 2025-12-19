import moment from 'moment';

export class DateHelper {

  public static startOfMonth() {

    let format = 'YYYY-MM-DD';
    const startOfMonth = moment().startOf('month').format(format);

    return moment(startOfMonth, format).toDate();
  }

  public static endOfMonth() {

    let format = 'YYYY-MM-DD';
    const endOfMonth = moment().endOf('month').format(format);

    return moment(endOfMonth, format).toDate();
  }

  public static matDateToSql(matDate : any) {
    return moment(matDate.toLocaleDateString(), 'MM/DD/YYYY').format('YYYY-MM-DD');
  }

  public static dateToday() {

    let format = 'MM/DD/YYYY';
    const dateToday = moment().format(format);

    return moment(dateToday, format).toDate();
  }

  public static dateTomorrow() {

    var today = new Date();
    var tomorrow = new Date();

    let format = 'MM/DD/YYYY';

    tomorrow.setDate(today.getDate()+1);


    const dateTomorrow = moment(tomorrow).format(format);

    return moment(dateTomorrow, format).toDate();
  }

  public static endDateForAweek(date:any) {

    var today = date;
    var tomorrow = new Date();

    let format = 'MM/DD/YYYY';

    tomorrow.setDate(today.getDate()+4);


    const dateTomorrow = moment(tomorrow).format(format);

    return moment(dateTomorrow, format).toDate();
  }

  public static datePlus1(date:any) {

    var today = date;
    var tomorrow = new Date();

    alert(tomorrow);

    let format = 'MM/DD/YYYY';

    tomorrow.setDate(date.getDate()+1);


    const dateTomorrow = moment(tomorrow).format(format);

    return moment(dateTomorrow, format).toDate();
  }


  public static datePlus2(date : any) {

    var today = date;
    var tomorrow = new Date();

    let format = 'MM/DD/YYYY';

    tomorrow.setDate(today.getDate()+2);


    const dateTomorrow = moment(tomorrow).format(format);

    return moment(dateTomorrow, format).toDate();
  }





  public static addDays(date:any, days: any) {

    var today = date;
    var tomorrow = new Date();

    let format = 'MM/DD/YYYY';

    tomorrow.setDate(today.getDate());

    const dateTomorrow =  moment(date, "MM/DD/YYYY").add('days', days);

    return moment(dateTomorrow, format).toDate();
  }

  public static startOfSelectedMonth(date : any) {

    let format = 'YYYY-MM-DD';
    const startOfMonth = moment(date, "MM/DD/YYYY").startOf('month').format(format);

    return moment(startOfMonth, format).toDate();
  }

  public static endOfSelectedMonth(date : any) {

    let format = 'YYYY-MM-DD';
    const endOfMonth = moment(date, "MM/DD/YYYY").endOf('month').format(format);

    return moment(endOfMonth, format).toDate();
  }

  public static noOfDaysSelectedMonth(date : any) {

    var days = moment(date, 'MM/DD/YYYY').endOf('month');
    return days.format('D');
  }

}
