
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

        


            import { Exception } from '../../../../../../../../java/lang/Exception.js';
        
import { HashMap } from '../../../../../../../../java/util/HashMap.js';
//not GWT import const HashMap

import { StoreFrontData } from '../../../../../../../../org/allbinary/business/context/modules/storefront/StoreFrontData.js';
//not GWT import const StoreFrontData

import { DomDocumentHelper } from '../../../../../../../../org/allbinary/data/tree/dom/document/DomDocumentHelper.js';
//not GWT import const DomDocumentHelper

import { XmlDocumentHelper } from '../../../../../../../../org/allbinary/data/tree/dom/document/XmlDocumentHelper.js';
//not GWT import const XmlDocumentHelper

//not plain js import { StdUtil } 
const StdUtil = globalThis.org.allbinary.logic.StdUtil;
type StdUtil<T = any, U = any> = typeof StdUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StdUtil;

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

import { Replace } from '../../../../../../../../org/allbinary/logic/string/regex/replace/Replace.js';
//not GWT import const Replace

import { TransformInfoData } from '../../../../../../../../org/allbinary/logic/visual/transform/info/TransformInfoData.js';
//not GWT import const TransformInfoData

import { TransformInfoInterface } from '../../../../../../../../org/allbinary/logic/visual/transform/info/TransformInfoInterface.js';
//not GWT import const TransformInfoInterface

import { TransformInfoObjectConfig } from '../../../../../../../../org/allbinary/logic/visual/transform/info/objectConfig/TransformInfoObjectConfig.js';
//not GWT import const TransformInfoObjectConfig

import { TransformInfoObjectConfigData } from '../../../../../../../../org/allbinary/logic/visual/transform/info/objectConfig/TransformInfoObjectConfigData.js';
//not GWT import const TransformInfoObjectConfigData

import { TransformTemplateCustomizerUtil } from '../../../../../../../../org/allbinary/logic/visual/transform/template/util/TransformTemplateCustomizerUtil.js';
//not GWT import const TransformTemplateCustomizerUtil

import { Document } from '../../../../../../../../org/w3c/dom/Document.js';
//not GWT import const Document

import { LogConfigTypeFactory } from '../../../../../../../../org/allbinary/logic/communication/log/config/type/LogConfigTypeFactory.js';
//not GWT import const LogConfigTypeFactory

import { LogConfigTypes } from '../../../../../../../../org/allbinary/logic/communication/log/config/type/LogConfigTypes.js';
//not GWT import const LogConfigTypes

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        
export class NoTemplateTransformInfoObjectConfig extends TransformInfoObjectConfig {
        

    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 1 ? 0 : args.length === 2 ? 1 : args.length === 3 ? 2 : -1;
    const superArguments = (args: any[], index: number): any[] => {
        
            if(index === 0) {
            const transformInfoInterface = args[0];
            return [transformInfoInterface];
            }
        
            if(index === 1) {
            const transformInfoInterface = args[0];
            const document = args[1];
            return [transformInfoInterface, document];
            }
        
            if(index === 2) {
            const transformInfoInterface = args[0];
            const name = args[1];
            const type = args[2];
            return [transformInfoInterface, name, type];
            }
        
            return []; };
        //@ts-ignore
        super(...superArguments(args, index));if(index === 0) {
            
            this.constructor$NoTemplateTransformInfoObjectConfig$0(args[0]);
            
        }
        else if(index === 1) {
            
            this.constructor$NoTemplateTransformInfoObjectConfig$1(args[0], args[1]);
            
        }
        else if(index === 2) {
            
            this.constructor$NoTemplateTransformInfoObjectConfig$2(args[0], args[1], args[2]);
            
        }
        
    }
    
    private constructor$NoTemplateTransformInfoObjectConfig$0(transformInfoInterface: Object): void {
        

                            //For kotlin this is before the body of the constructor.
                    

    }
    
    private constructor$NoTemplateTransformInfoObjectConfig$1(transformInfoInterface: Object, document: Object): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.setDocument(this.generate(this.toXmlDoc()));
    

    }
    
    private constructor$NoTemplateTransformInfoObjectConfig$2(transformInfoInterface: Object, name: string, type: string): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.setDocument(this.generate(this.toXmlDoc()));
    

    }
    
                //@Throws(Exception.constructor)
            
    generate(objectConfigDocument: Document): Document{

    let docString: string = XmlDocumentHelper.toString(objectConfigDocument)!;;
    

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.VIEW))
                        
                                    {
                                    this.logUtil!.putF("Initial ObjectConfig: " +docString, this, "generate()");
    

                                    }
                                

    let storeName: string = this.getTransformInfoInterface()!.getStoreName()!;;
    

    let viewName: string = this.getTransformInfoInterface()!.getName()!;;
    

    let hashMap: HashMap<any, any> = StdUtil.getInstance()!.createHashMap()!;;
    

    let VARKEY: string = TransformInfoObjectConfigData.getInstance()!.VARKEY;;
    
hashMap!.put(VARKEY +StoreFrontData.getInstance()!.NAME, storeName);
    
hashMap!.put(VARKEY +TransformInfoData.getInstance()!.OWNER, viewName);
    

    let pageName: string = TransformTemplateCustomizerUtil.getInstance()!.getPageNameHack(this.getTransformInfoInterface()!.getName(), this.getTransformInfoInterface()!.getStoreName())!;;
    
hashMap!.put(VARKEY +TransformInfoData.getInstance()!.PARTIAL, pageName);
    

    let replace: Replace = new Replace(hashMap);;
    

    let newObjectConfigDocument: Document = DomDocumentHelper.create$overload3(replace.all(docString))!;;
    

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.VIEW))
                        
                                    {
                                    this.logUtil!.putF("Final ObjectConfig: " +XmlDocumentHelper.toString(newObjectConfigDocument), this, "generate()");
    

                                    }
                                



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return newObjectConfigDocument;
    
}


}

