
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

        


            import { Object } from '../../../../../java/lang/Object.js';
        
            import { System } from '../../../../../java/lang/System.js';
        
//not plain js import { NullUtil } 
const NullUtil = globalThis.org.allbinary.logic.NullUtil;
type NullUtil<T = any, U = any> = typeof NullUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof NullUtil;

//not plain js import { StringUtil } 
const StringUtil = globalThis.org.allbinary.logic.string.StringUtil;
type StringUtil<T = any, U = any> = typeof StringUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringUtil;

//not plain js import { CommonStrings } 
const CommonStrings = globalThis.org.allbinary.string.CommonStrings;
type CommonStrings<T = any, U = any> = typeof CommonStrings extends abstract new (...args: any[]) => infer Instance ? Instance : typeof CommonStrings;

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        //not plain js - same folder import { LogFormatUtil } 
const LogFormatUtil = globalThis.org.allbinary.logic.communication.log.LogFormatUtil;
//ActualPlatform
/*actual*/ export class PreLogUtil
            extends Object
         {
        

    /*actual*/ public static put(specialMessage: string, anyType: any, functionName: string){
PreLogUtil.putOE(specialMessage, anyType, functionName, NullUtil.getInstance()!.NULL_OBJECT);
    
}


    private static readonly LOG_SUCCESS: string = "org.allbinary: ";

    /*actual*/ public static putOE(specialMessage: string, anyType: any, functionName: string, exception: any){

    let className: string = CommonStrings.getInstance()!.EMPTY;;
    

                        if(anyType!.constructor.name.toString()! != 
                                    null
                                )
                        
                                    {
                                    className= (anyType!.constructor.name.toString()!);
    

                                    }
                                

    let message: string = LogFormatUtil.getInstance()!.get(className, functionName, specialMessage, exception)!;;
    
console.log(PreLogUtil.LOG_SUCCESS + message);
    
}


    /*actual*/ public static putS(specialMessage: string, className: string, functionName: string){
PreLogUtil.putSE(specialMessage, className, functionName, NullUtil.getInstance()!.NULL_OBJECT);
    
}


    /*actual*/ public static putSE(specialMessage: string, className: string, functionName: string, exception: any){

    let message: string = LogFormatUtil.getInstance()!.get(className, functionName, specialMessage, exception)!;;
    
console.log(PreLogUtil.LOG_SUCCESS + message);
    
}


    public static getClassName(anyType: any): string{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return anyType!.constructor.name.toString()!;;
    
}


public constructor (){

            super();
        }


}

