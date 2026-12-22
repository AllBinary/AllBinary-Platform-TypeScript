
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
        
            import { Exception } from '../../../../../java/lang/Exception.js';
        
import { HashMap } from '../../../../../java/util/HashMap.js';
//not GWT import const HashMap

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

//not plain js import { CommonStrings } 
const CommonStrings = globalThis.org.allbinary.string.CommonStrings;
type CommonStrings<T = any, U = any> = typeof CommonStrings extends abstract new (...args: any[]) => infer Instance ? Instance : typeof CommonStrings;

import { Node } from '../../../../../org/w3c/dom/Node.js';
//not GWT import const Node

import { LogConfigTypeFactory } from '../../../../../org/allbinary/logic/communication/log/config/type/LogConfigTypeFactory.js';
//not GWT import const LogConfigTypeFactory

import { LogConfigTypes } from '../../../../../org/allbinary/logic/communication/log/config/type/LogConfigTypes.js';
//not GWT import const LogConfigTypes

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { CategoryPropertiesFactoryInterface } from './CategoryPropertiesFactoryInterface.js';
//sameFolderImports - not GWT import - same folder const CategoryPropertiesFactoryInterface
import { CategoryPropertiesInterface } from './CategoryPropertiesInterface.js';
//sameFolderImports - not GWT import - same folder const CategoryPropertiesInterface
import { CategoryProperties } from './CategoryProperties.js';
//sameFolderImports - not GWT import - same folder const CategoryProperties

export class CategoryPropertiesFactory
            extends Object
         implements CategoryPropertiesFactoryInterface {
        

    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    private categoryPropertiesInterface: CategoryPropertiesInterface;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 1 && typeof args[0] === 'string' ? 0 : args.length === 1 && !/number|string|boolean|bigint|undefined/.test(typeof args[0]) ? 1 : args.length === 1 && args[0] instanceof HashMap ? 2 : args.length === 1 && (args[0] == null || typeof args[0] === 'string') ? 0 : args.length === 1 && (args[0] == null || !/number|string|boolean|bigint|undefined/.test(typeof args[0])) ? 1 : args.length === 1 && (args[0] == null || args[0] instanceof HashMap) ? 2 : args.length === 1 ? 0 : -1;
    super();if(index === 0) {
            
            this.constructor$CategoryPropertiesFactory$0(args[0]);
            
        }
        else if(index === 1) {
            
            this.constructor$CategoryPropertiesFactory$1(args[0]);
            
        }
        else if(index === 2) {
            
            this.constructor$CategoryPropertiesFactory$2(args[0]);
            
        }
        
    }
    
    private constructor$CategoryPropertiesFactory$0(name: string): void {
        this.categoryPropertiesInterface= new CategoryProperties(name) as CategoryPropertiesInterface;
    

    }
    
    private constructor$CategoryPropertiesFactory$1(node: Node): void {
        this.categoryPropertiesInterface= new CategoryProperties(node) as CategoryPropertiesInterface;
    

    }
    
    private constructor$CategoryPropertiesFactory$2(categoryPropertiesHashMap: HashMap<any, any>): void {
        this.categoryPropertiesInterface= new CategoryProperties(categoryPropertiesHashMap) as CategoryPropertiesInterface;
    

    }
    
    public getInstance(): CategoryPropertiesInterface{

 try { 


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.categoryPropertiesInterface as CategoryPropertiesInterface;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  

    let commonStrings: CommonStrings = CommonStrings.getInstance()!;;
    

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.ENTITYFACTORYERROR))
                        
                                    {
                                    this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.GET_INSTANCE, e);
    

                                    }
                                



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return null;
    

 }
   }
 
}


}

