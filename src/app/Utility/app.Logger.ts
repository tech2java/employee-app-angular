export interface ILogger{
    Log():void;
    
}

export class BaseLogger implements ILogger{
    Log(): void {
        // Do nothing
    }   
}


export class ConsoleLogger extends  BaseLogger{
    override Log(): void {
        console.log("This is a log message from ConsoleLogger class");
    }
}

export class DatabaseLogger extends BaseLogger{
    override Log(): void {
        console.log("This is a log message from DatabaseLogger class");
    }
}
