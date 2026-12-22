
        /*
                * 
                *  AllBinary Open License Version 1
                *  Copyright (c) 2011 AllBinary
                *  
                *  By agreeing to this license you and any business entity you represent are
                *  legally bound to the AllBinary Open License Version 1 legal agreement.
                *  
                *  You may obtain the AllBinary Open License Version 1 legal agreement from
                *  AllBinary or the root directory of AllBinary's AllBinary Platform repository.
                *  
                *  Created By: Travis Berthelot  
        */
        
        /* Generated Code Do Not Modify */

        


            import { Exception } from '../../../../java/lang/Exception.js';
        
import { GuiLog } from '../../../../org/allbinary/logic/communication/log/GuiLog.js';
//not GWT import const GuiLog

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        
export class GraphicsException extends Exception {
        

    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    private readonly guiLog: GuiLog = GuiLog.getInstance()!;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 3 && typeof args[0] === 'string' && true && typeof args[2] === 'string' ? 0 : args.length === 3 && typeof args[0] === 'string' && typeof args[1] === 'string' && typeof args[2] === 'string' ? 1 : args.length === 3 && (args[0] == null || typeof args[0] === 'string') && (args[1] == null || true) && (args[2] == null || typeof args[2] === 'string') ? 0 : args.length === 3 && (args[0] == null || typeof args[0] === 'string') && (args[1] == null || typeof args[1] === 'string') && (args[2] == null || typeof args[2] === 'string') ? 1 : args.length === 3 ? 0 : -1;
    const superArguments = (args: any[], index: number): any[] => {
        
            if(index === 0) {
            const msg = args[0];
            const obj = args[1];
            const method = args[2];
            return [msg];
            }
        
            if(index === 1) {
            const msg = args[0];
            const className = args[1];
            const method = args[2];
            return [msg];
            }
        
            return []; };
        //@ts-ignore
        super(...superArguments(args, index));if(index === 0) {
            
            this.constructor$GraphicsException$0(args[0], args[1], args[2]);
            
        }
        else if(index === 1) {
            
            this.constructor$GraphicsException$1(args[0], args[1], args[2]);
            
        }
        
    }
    
    private constructor$GraphicsException$0(msg: string, obj: any, method: string): void {
        

                            //For kotlin this is before the body of the constructor.
                    

 try { this.guiLog!.showDialog(msg);
    
this.logUtil!.put(msg, obj, method, this);
    
 }
 catch (caught: any) {
 {
  const e = caught;
  

 }
   }
 

    }
    
    private constructor$GraphicsException$1(msg: string, className: string, method: string): void {
        

                            //For kotlin this is before the body of the constructor.
                    

 try { this.guiLog!.showDialog(msg);
    
this.logUtil!.put(msg, className, method, this);
    
 }
 catch (caught: any) {
 {
  const e = caught;
  

 }
   }
 

    }
    
}

