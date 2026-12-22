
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
        
            import { Integer } from '../../../../../java/lang/Integer.js';
        
import { HashMap } from '../../../../../java/util/HashMap.js';
//not GWT import const HashMap

import { CategoryData } from '../../../../../org/allbinary/business/category/CategoryData.js';
//not GWT import const CategoryData

import { CategoryInterface } from '../../../../../org/allbinary/business/category/CategoryInterface.js';
//not GWT import const CategoryInterface

//not plain js import { StringUtil } 
const StringUtil = globalThis.org.allbinary.logic.string.StringUtil;
type StringUtil<T = any, U = any> = typeof StringUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringUtil;

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { CategoryHierarchyInterface } from './CategoryHierarchyInterface.js';
//sameFolderImports - not GWT import - same folder const CategoryHierarchyInterface

function jr$int(a: any): any { return typeof a !== 'object' && a !== undefined ? a : a == null ? jr$null() : a.intValue(); }
function jr$null(): never { throw new TypeError('null'); }

export class CategoryHierarchy
            extends Object
         implements CategoryHierarchyInterface {
        

    private rootCategoryInterface: CategoryInterface;

    private parentCategoryInterface: CategoryInterface;

    private level: number= 0;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 2 ? 0 : args.length === 3 && !/number|string|boolean|bigint|undefined/.test(typeof args[0]) && !/number|string|boolean|bigint|undefined/.test(typeof args[1]) && typeof args[2] === 'number' ? 1 : args.length === 3 && !/number|string|boolean|bigint|undefined/.test(typeof args[0]) && !/number|string|boolean|bigint|undefined/.test(typeof args[1]) && args[2] instanceof HashMap ? 2 : args.length === 3 && (args[0] == null || !/number|string|boolean|bigint|undefined/.test(typeof args[0])) && (args[1] == null || !/number|string|boolean|bigint|undefined/.test(typeof args[1])) && typeof args[2] === 'number' ? 1 : args.length === 3 && (args[0] == null || !/number|string|boolean|bigint|undefined/.test(typeof args[0])) && (args[1] == null || !/number|string|boolean|bigint|undefined/.test(typeof args[1])) && (args[2] == null || args[2] instanceof HashMap) ? 2 : args.length === 3 ? 1 : -1;
    super();if(index === 0) {
            
            this.constructor$CategoryHierarchy$0(args[0], args[1]);
            
        }
        else if(index === 1) {
            
            this.constructor$CategoryHierarchy$1(args[0], args[1], args[2]);
            
        }
        else if(index === 2) {
            
            this.constructor$CategoryHierarchy$2(args[0], args[1], args[2]);
            
        }
        
    }
    
    private constructor$CategoryHierarchy$0(rootCategoryInterface: CategoryInterface, parentCategoryInterface: CategoryInterface): void {
        this.level= 0;
    
this.setRoot(rootCategoryInterface);
    
this.setParent(parentCategoryInterface);
    

    }
    
    private constructor$CategoryHierarchy$1(rootCategoryInterface: CategoryInterface, parentCategoryInterface: CategoryInterface, level: number): void {
        this.level= level;
    
this.setRoot(rootCategoryInterface);
    
this.setParent(parentCategoryInterface);
    

    }
    
    private constructor$CategoryHierarchy$2(rootCategoryInterface: CategoryInterface, parentCategoryInterface: CategoryInterface, categoryPropertiesHashMap: HashMap<any, any>): void {
        
    let levelString: string = StringUtil.getInstance()!.getNonNull(categoryPropertiesHashMap!.get(CategoryData.getInstance()!.LEVEL) as string)!;;
    
this.level= jr$int(new Integer(levelString));
    
this.setRoot(rootCategoryInterface);
    
this.setParent(parentCategoryInterface);
    

    }
    
    public getLevel(): number{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.level;
    
}


    public getLevelString(): string{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.level.toString();;
    
}


    public setLevel(level: number){
this.level= level;
    
}


    public setParent(categoryInterface: CategoryInterface){
this.parentCategoryInterface= categoryInterface;
    
}


    public setRoot(categoryInterface: CategoryInterface){
this.rootCategoryInterface= categoryInterface;
    
}


    public getRoot(): CategoryInterface{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.rootCategoryInterface;
    
}


    public getParent(): CategoryInterface{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.parentCategoryInterface;
    
}


}

