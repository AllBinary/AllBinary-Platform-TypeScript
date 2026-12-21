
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

        


            import { Object } from '../../../java/lang/Object.js';
        
            import { Runtime } from '../../../java/lang/Runtime.js';
        
//not plain js import { StringMaker } 
const StringMaker = globalThis.org.allbinary.logic.string.StringMaker;
type StringMaker<T = any, U = any> = typeof StringMaker extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringMaker;

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        
function jr$big(a: any): any { return (globalThis as any).BigInt(a); }
function jr$long(a: any): any { const b = (globalThis as any).BigInt.asIntN(64, a); return b >= -9007199254740991 && b <= 9007199254740991 ? Number(b) : b; }
function jr$lsub(a: any, b: any): any { if (typeof a === 'number' && typeof b === 'number') { const c = a - b; if (jr$safe(c)) return c; } return jr$long(jr$big(a) - jr$big(b)); }
function jr$safe(a: number): boolean { return a >= -9007199254740991 && a <= 9007199254740991; }
//ActualPlatform
/*actual*/ export class Memory
            extends Object
         {
        

    /*actual*/ public static getInfo(): string{

    let stringBuffer: StringMaker = new StringMaker();;
    

    let maxUtilizedMemoryAvailable: number = Runtime.getRuntime()!.maxMemory()!;;
    

    let memoryUsed: number = Runtime.getRuntime()!.totalMemory()!;;
    
stringBuffer!.append("APK Memory: Available: ");
    
stringBuffer!.appendlong(maxUtilizedMemoryAvailable);
    
stringBuffer!.append("/");
    
stringBuffer!.appendlong(Runtime.getRuntime()!.maxMemory());
    
stringBuffer!.append(" Used: ");
    
stringBuffer!.appendlong(memoryUsed);
    
stringBuffer!.append(" Free: ");
    
stringBuffer!.appendlong(jr$lsub(maxUtilizedMemoryAvailable, memoryUsed));
    
stringBuffer!.append("/");
    
stringBuffer!.appendlong(jr$lsub(Runtime.getRuntime()!.maxMemory(), memoryUsed));
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return stringBuffer!.toString();;
    
}


}

