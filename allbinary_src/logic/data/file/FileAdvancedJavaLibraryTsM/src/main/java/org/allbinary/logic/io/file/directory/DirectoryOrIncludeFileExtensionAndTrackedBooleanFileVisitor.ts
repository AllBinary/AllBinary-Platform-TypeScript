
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

        


            import { System } from '../../../../../../java/lang/System.js';
        
import { GitProcessHelper } from '../../../../../../org/allbinary/java/runtime/process/git/GitProcessHelper.js';
//not GWT import const GitProcessHelper

import { AbFile } from '../../../../../../org/allbinary/logic/io/file/AbFile.js';
//not GWT import const AbFile

import { CommonDataFileStrings } from '../../../../../../org/allbinary/logic/io/file/CommonDataFileStrings.js';
//not GWT import const CommonDataFileStrings

import { IncludeFileExtensionsBooleanFileVisitor } from '../../../../../../org/allbinary/logic/io/file/visitor/IncludeFileExtensionsBooleanFileVisitor.js';
//not GWT import const IncludeFileExtensionsBooleanFileVisitor

//not plain js import { BasicArrayList } 
const BasicArrayList = globalThis.org.allbinary.util.BasicArrayList;
type BasicArrayList<T = any, U = any> = typeof BasicArrayList extends abstract new (...args: any[]) => infer Instance ? Instance : typeof BasicArrayList;

//not plain js import { BasicArrayListD } 
const BasicArrayListD = globalThis.org.allbinary.util.BasicArrayListD;
type BasicArrayListD<T = any, U = any> = typeof BasicArrayListD extends abstract new (...args: any[]) => infer Instance ? Instance : typeof BasicArrayListD;

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { TrackedStrings } from './TrackedStrings.js';
//sameFolderImports - not GWT import - same folder const TrackedStrings

function jr$bool(a: any): any { return typeof a !== 'object' && a !== undefined ? a : a == null ? jr$null() : a.booleanValue ? a.booleanValue() : a.valueOf(); }
function jr$null(): never { throw new TypeError('null'); }

export class DirectoryOrIncludeFileExtensionAndTrackedBooleanFileVisitor extends IncludeFileExtensionsBooleanFileVisitor {
        

    public static main(args: string[]){

    let commonFileStrings: CommonDataFileStrings = CommonDataFileStrings.getInstance()!;;
    

    let list: BasicArrayList = new BasicArrayListD();;
    
list.add(commonFileStrings!.JAVA);
    

    let filePath: string = "G:\\mnt\\bc\\mydev\\games\\ZeptoRacer\\platform\\j2se\\ZeptoRacerStaticPathsJ2SEM\\target\\dependency\\org\\allbinary\\logic\\system\\security\\licensing\\ZeptoRacerPCClientInformation.java";;
    

    let result: boolean = jr$bool(new DirectoryOrIncludeFileExtensionAndTrackedBooleanFileVisitor(list).visit$overload2(AbFile.createAbFileFromRawPath(filePath)));;
    
console.log(filePath +" is Tracked: " +result);
    
}


    private readonly trackedStrings: TrackedStrings = TrackedStrings.getInstance()!;

    private readonly gitProcessHelper: GitProcessHelper = GitProcessHelper.getInstance()!;

    private includesString: string;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 1 ? 0 : args.length === 2 ? 1 : -1;
    const superArguments = (args: any[], index: number): any[] => {
        
            if(index === 0) {
            const filterStringBasicArrayList = args[0];
            return [filterStringBasicArrayList];
            }
        
            if(index === 1) {
            const filterStringBasicArrayList = args[0];
            const includesString = args[1];
            return [filterStringBasicArrayList];
            }
        
            return []; };
        //@ts-ignore
        super(...superArguments(args, index));if(index === 0) {
            
            this.constructor$DirectoryOrIncludeFileExtensionAndTrackedBooleanFileVisitor$0(args[0]);
            
        }
        else if(index === 1) {
            
            this.constructor$DirectoryOrIncludeFileExtensionAndTrackedBooleanFileVisitor$1(args[0], args[1]);
            
        }
        
    }
    
    private constructor$DirectoryOrIncludeFileExtensionAndTrackedBooleanFileVisitor$0(filterStringBasicArrayList: BasicArrayList): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.includesString= 
                                        null
                                    ;
    

    }
    
    private constructor$DirectoryOrIncludeFileExtensionAndTrackedBooleanFileVisitor$1(filterStringBasicArrayList: BasicArrayList, includesString: string): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.includesString= includesString;
    

    }
    
 
    public visit$overload2(file: AbFile): Boolean{

                        if(file.isDirectory())
                        
                                    {
                                    


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return true;
    

                                    }
                                

                        if(this.includesString == 
                                    null
                                 || file.getAbsolutePath()!.indexOf(this.includesString) >= 0)
                        
                                    {
                                    


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return super.visit$overload2(file);;
    

                                    }
                                
                        else {
                            


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return false;
    

                        }
                            
}


 
    public visit$overload3(file: AbFile, fileNameString: string): Boolean{

    let filePath: string = file.getPath()!;;
    

                        if(jr$bool(super.visit$overload3(file, fileNameString)))
                        
                                    {
                                    
                        if(!(filePath!.includes(this.trackedStrings!.APPLICATION) || filePath!.includes(this.trackedStrings!.APP) || filePath!.includes(this.trackedStrings!.HTML_TEMP)))
                        
                                    {
                                    
                        if(!(filePath!.includes(this.trackedStrings!.TARGET_PATH_WINDOWS) || filePath!.includes(this.trackedStrings!.TARGET_PATH_UNIX)))
                        
                                    {
                                    
                        if(this.gitProcessHelper!.isTracked(file))
                        
                                    {
                                    


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return true;
    

                                    }
                                
                        else {
                            
                        }
                            

                                    }
                                
                        else {
                            
                        }
                            

                                    }
                                
                        else {
                            
                        }
                            

                                    }
                                



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return false;
    
}


}

