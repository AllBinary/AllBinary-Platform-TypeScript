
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
        
            import { System } from '../../../../../java/lang/System.js';
        
//not plain js import { PreLogUtil } 
const PreLogUtil = globalThis.org.allbinary.logic.communication.log.PreLogUtil;
type PreLogUtil<T = any, U = any> = typeof PreLogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof PreLogUtil;

//not plain js import { StringMaker } 
const StringMaker = globalThis.org.allbinary.logic.string.StringMaker;
type StringMaker<T = any, U = any> = typeof StringMaker extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringMaker;

//not plain js import { StringUtil } 
const StringUtil = globalThis.org.allbinary.logic.string.StringUtil;
type StringUtil<T = any, U = any> = typeof StringUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringUtil;

//not plain js import { CommonSeps } 
const CommonSeps = globalThis.org.allbinary.string.CommonSeps;
type CommonSeps<T = any, U = any> = typeof CommonSeps extends abstract new (...args: any[]) => infer Instance ? Instance : typeof CommonSeps;

//not plain js import { CommonStrings } 
const CommonStrings = globalThis.org.allbinary.string.CommonStrings;
type CommonStrings<T = any, U = any> = typeof CommonStrings extends abstract new (...args: any[]) => infer Instance ? Instance : typeof CommonStrings;

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        
export class SystemProperties
            extends Object
         {
        

    private static readonly instance: SystemProperties = new SystemProperties();

    /*actual*/ public static getInstance(): SystemProperties{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return SystemProperties.instance;
    
}


    readonly commonStrings: CommonStrings = CommonStrings.getInstance()!;

    private readonly OS_NAME: string = "os.name";

    private readonly OS_ARCH: string = "os.arch";

    private readonly OS_VERSION: string = "os.version";

    private readonly USER_HOME: string = "user.home";

private constructor (){

            super();
        }


    /*actual*/ public getName(): string{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty(this.OS_NAME);;
    
}


    /*actual*/ public getArch(): string{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty(this.OS_ARCH);;
    
}


    /*actual*/ public getVersion(): string{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty(this.OS_VERSION);;
    
}


    public getUserHomePath(): string{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty(this.USER_HOME);;
    
}


    /*actual*/ public getJavaHome(): string{

 try { 


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty("java.java.home");;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  
PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getJavaHome()", e);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return StringUtil.getInstance()!.NULL_STRING;
    

 }
   }
 
}


    /*actual*/ public getTempDir(): string{

 try { 


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty("java.io.tmpdir");;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  
PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getTempDir()", e);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return StringUtil.getInstance()!.NULL_STRING;
    

 }
   }
 
}


    /*actual*/ public getLibraryPath(): string{

 try { 


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty("java.library.path");;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  
PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getLibraryPath()", e);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return StringUtil.getInstance()!.NULL_STRING;
    

 }
   }
 
}


    public getClassPath(): string{

 try { 


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty("java.class.path");;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  
PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getClassPath()", e);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return StringUtil.getInstance()!.NULL_STRING;
    

 }
   }
 
}


    /*actual*/ public getUserHome(): string{

 try { 


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty("user.home");;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  
PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getUserHome()", e);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return StringUtil.getInstance()!.NULL_STRING;
    

 }
   }
 
}


    /*actual*/ public getUserDir(): string{

 try { 


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return System.getProperty("user.dir");;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  
PreLogUtil.putOE(this.commonStrings!.EXCEPTION, this, "getUserDir()", e);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return StringUtil.getInstance()!.NULL_STRING;
    

 }
   }
 
}


    /*actual*/ public printUsage(anyType: any){
console.log(new StringMaker().append("Usage: java -cp ")!.append(this.getClassPath())!.append(CommonSeps.getInstance()!.SPACE)!.append(anyType!.constructor.name.toString()!)!.toString());
    
}


}

