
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

        


            import { Exception } from '../../../../../../../java/lang/Exception.js';
        
import { HashMap } from '../../../../../../../java/util/HashMap.js';
//not GWT import const HashMap

import { StoreFrontData } from '../../../../../../../org/allbinary/business/context/modules/storefront/StoreFrontData.js';
//not GWT import const StoreFrontData

import { DomDocumentHelper } from '../../../../../../../org/allbinary/data/tree/dom/document/DomDocumentHelper.js';
//not GWT import const DomDocumentHelper

import { XmlDocumentHelper } from '../../../../../../../org/allbinary/data/tree/dom/document/XmlDocumentHelper.js';
//not GWT import const XmlDocumentHelper

//not plain js import { StdUtil } 
const StdUtil = globalThis.org.allbinary.logic.StdUtil;
type StdUtil<T = any, U = any> = typeof StdUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StdUtil;

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

//not plain js import { StringMaker } 
const StringMaker = globalThis.org.allbinary.logic.string.StringMaker;
type StringMaker<T = any, U = any> = typeof StringMaker extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringMaker;

//not plain js import { StringUtil } 
const StringUtil = globalThis.org.allbinary.logic.string.StringUtil;
type StringUtil<T = any, U = any> = typeof StringUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringUtil;

import { Replace } from '../../../../../../../org/allbinary/logic/string/regex/replace/Replace.js';
//not GWT import const Replace

import { AbeClientInformationInterface } from '../../../../../../../org/allbinary/logic/system/security/licensing/AbeClientInformationInterface.js';
//not GWT import const AbeClientInformationInterface

import { RootTransformInfoData } from '../../../../../../../org/allbinary/logic/visual/transform/info/RootTransformInfoData.js';
//not GWT import const RootTransformInfoData

import { TransformInfoData } from '../../../../../../../org/allbinary/logic/visual/transform/info/TransformInfoData.js';
//not GWT import const TransformInfoData

import { TransformInfoHttp } from '../../../../../../../org/allbinary/logic/visual/transform/info/TransformInfoHttp.js';
//not GWT import const TransformInfoHttp

import { TransformInfoInterface } from '../../../../../../../org/allbinary/logic/visual/transform/info/TransformInfoInterface.js';
//not GWT import const TransformInfoInterface

import { TransformTemplateFactory } from '../../../../../../../org/allbinary/logic/visual/transform/template/TransformTemplateFactory.js';
//not GWT import const TransformTemplateFactory

import { TransformTemplateInterface } from '../../../../../../../org/allbinary/logic/visual/transform/template/TransformTemplateInterface.js';
//not GWT import const TransformTemplateInterface

import { TransformTemplateCustomizerUtil } from '../../../../../../../org/allbinary/logic/visual/transform/template/util/TransformTemplateCustomizerUtil.js';
//not GWT import const TransformTemplateCustomizerUtil

//not plain js import { CommonSeps } 
const CommonSeps = globalThis.org.allbinary.string.CommonSeps;
type CommonSeps<T = any, U = any> = typeof CommonSeps extends abstract new (...args: any[]) => infer Instance ? Instance : typeof CommonSeps;

import { Document } from '../../../../../../../org/w3c/dom/Document.js';
//not GWT import const Document

import { LogConfigTypeFactory } from '../../../../../../../org/allbinary/logic/communication/log/config/type/LogConfigTypeFactory.js';
//not GWT import const LogConfigTypeFactory

import { LogConfigTypes } from '../../../../../../../org/allbinary/logic/communication/log/config/type/LogConfigTypes.js';
//not GWT import const LogConfigTypes

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { TransformInfoObjectConfig } from './TransformInfoObjectConfig.js';
//sameFolderImports - not GWT import - same folder const TransformInfoObjectConfig
import { TransformInfoObjectConfigData } from './TransformInfoObjectConfigData.js';
//sameFolderImports - not GWT import - same folder const TransformInfoObjectConfigData

export class GenericStoreTransformInfoObjectConfig extends TransformInfoObjectConfig {
        

    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    abeClientInformation: AbeClientInformationInterface;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 2 ? 0 : args.length === 3 ? 1 : args.length === 4 ? 2 : -1;
    const superArguments = (args: any[], index: number): any[] => {
        
            if(index === 0) {
            const abeClientInformation = args[0];
            const transformInfoInterface = args[1];
            return [transformInfoInterface];
            }
        
            if(index === 1) {
            const abeClientInformation = args[0];
            const transformInfoInterface = args[1];
            const document = args[2];
            return [transformInfoInterface, document];
            }
        
            if(index === 2) {
            const abeClientInformation = args[0];
            const transformInfoInterface = args[1];
            const name = args[2];
            const type = args[3];
            return [transformInfoInterface, name, type];
            }
        
            return []; };
        //@ts-ignore
        super(...superArguments(args, index));if(index === 0) {
            
            this.constructor$GenericStoreTransformInfoObjectConfig$0(args[0], args[1]);
            
        }
        else if(index === 1) {
            
            this.constructor$GenericStoreTransformInfoObjectConfig$1(args[0], args[1], args[2]);
            
        }
        else if(index === 2) {
            
            this.constructor$GenericStoreTransformInfoObjectConfig$2(args[0], args[1], args[2], args[3]);
            
        }
        
    }
    
    private constructor$GenericStoreTransformInfoObjectConfig$0(abeClientInformation: Object, transformInfoInterface: Object): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.abeClientInformation= abeClientInformation;
    

    }
    
    private constructor$GenericStoreTransformInfoObjectConfig$1(abeClientInformation: Object, transformInfoInterface: Object, document: Object): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.abeClientInformation= abeClientInformation;
    
this.setDocument(this.generate$overload1(this.toXmlDoc()));
    

    }
    
    private constructor$GenericStoreTransformInfoObjectConfig$2(abeClientInformation: Object, transformInfoInterface: Object, name: string, type: string): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.abeClientInformation= abeClientInformation;
    
this.setDocument(this.generate$overload1(this.toXmlDoc()));
    

    }
    generate(...args: any[]): any {
   
   
    if (args.length === 2 && typeof args[0] === 'string') return this.generate$overload2(args[0], args[1]);
   
    if (args.length === 1) return this.generate$overload1(args[0]);
   
   throw new TypeError('No matching overload: generate'); }
  
                //@Throws(Exception.constructor)
            
    generate$overload1(objectConfigDocument: Document): Document{

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.VIEW))
                        
                                    {
                                    
    let stringBuffer: StringMaker = new StringMaker();;
    
stringBuffer!.append("TransformInfo: ");
    

                        if(this.getTransformInfoInterface() != 
                                    null
                                )
                        
                                    {
                                    stringBuffer!.append(this.getTransformInfoInterface()!.getName());
    

                                    }
                                
                        else {
                            stringBuffer!.append("No Owner!?#@");
    

                        }
                            
this.logUtil!.putF(stringBuffer!.toString(), this, "generate()");
    

                                    }
                                

    let transformInfoHttpStoreInterface: TransformInfoHttp = this.getTransformInfoInterface() as TransformInfoHttp;;
    

    let objectConfigDocumentString: string = XmlDocumentHelper.toString(objectConfigDocument)!;;
    

    let replaceHashMap: HashMap<any, any> = this.createReplaceHashMap(transformInfoHttpStoreInterface, objectConfigDocumentString)!;;
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.generate$overload2(objectConfigDocumentString, replaceHashMap);;
    
}


                //@Throws(Exception.constructor)
            
    createReplaceHashMap(transformInfoHttpStoreInterface: TransformInfoHttp, objectConfigDocumentString: string): HashMap<any, any>{

    let storeName: string = transformInfoHttpStoreInterface!.getStoreName()!;;
    

    let hashMap: HashMap<any, any> = this.createHashMap(transformInfoHttpStoreInterface, objectConfigDocumentString)!;;
    

    let transformInfoObjectConfigData: TransformInfoObjectConfigData = TransformInfoObjectConfigData.getInstance()!;;
    
hashMap!.put(transformInfoObjectConfigData!.VARKEY +StoreFrontData.getInstance()!.NAME, storeName);
    

    let pageName: string = TransformTemplateCustomizerUtil.getInstance()!.getPageNameHack(this.getTransformInfoInterface()!.getName(), storeName)!;;
    
hashMap!.put(transformInfoObjectConfigData!.VARKEY +TransformInfoData.getInstance()!.PARTIAL, pageName);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return hashMap;
    
}


                //@Throws(Exception.constructor)
            
    createHashMap(transformInfoHttpStoreInterface: TransformInfoHttp, objectConfigDocumentString: string): HashMap<any, any>{

    let hashMap: HashMap<any, any> = StdUtil.getInstance()!.createHashMap()!;;
    

    let storeName: string = transformInfoHttpStoreInterface!.getStoreName()!;;
    

    let propertiesHashMap: HashMap<any, any> = transformInfoHttpStoreInterface!.getPropertiesHashMap()!;;
    

    let templateNameOverride: string = StringUtil.getInstance()!.getNonNull(propertiesHashMap!.get(TransformInfoData.getInstance()!.PARTIAL) as string)!;;
    

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.VIEW))
                        
                                    {
                                    this.logUtil!.putF("TemplateNameOverride: " +templateNameOverride, this, "generate()");
    

                                    }
                                

    let templateNameStringBuffer: StringMaker = new StringMaker();;
    
templateNameStringBuffer!.append(storeName);
    
templateNameStringBuffer!.append(templateNameOverride);
    
templateNameStringBuffer!.append(CommonSeps.getInstance()!.SPACE);
    
templateNameStringBuffer!.append(RootTransformInfoData.NAME);
    

    let templateNameKey: string = TransformInfoObjectConfigData.getInstance()!.VARKEY +TransformInfoData.getInstance()!.OWNER;;
    

                        if(objectConfigDocumentString!.indexOf(templateNameKey) !=   -1)
                        
                                    {
                                    
    let templateInterface: TransformTemplateInterface = TransformTemplateFactory.getInstance$overload1()!.getInstance$overload2(this.abeClientInformation, templateNameStringBuffer!.toString(), transformInfoHttpStoreInterface!.getPropertiesHashMap(), transformInfoHttpStoreInterface!.getPageContext())!;;
    

    let selectedTemplate: string = templateInterface!.getName()!;;
    
hashMap!.put(templateNameKey, selectedTemplate);
    

                                    }
                                



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return hashMap;
    
}


                //@Throws(Exception.constructor)
            
    generate$overload2(objectConfigDocumentString: string, hashMap: HashMap<any, any>): Document{

    let replace: Replace = new Replace(hashMap);;
    

    let newObjectConfigDocument: Document = DomDocumentHelper.create$overload3(replace.all(objectConfigDocumentString))!;;
    

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.VIEW))
                        
                                    {
                                    this.logUtil!.putF("Final ObjectConfig: " +XmlDocumentHelper.toString(newObjectConfigDocument), this, "generate()");
    

                                    }
                                



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return newObjectConfigDocument;
    
}


}

