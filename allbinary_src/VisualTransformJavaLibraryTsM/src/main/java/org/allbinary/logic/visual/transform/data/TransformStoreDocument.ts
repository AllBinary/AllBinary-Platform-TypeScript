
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

        


            import { Exception } from '../../../../../../java/lang/Exception.js';
        
import { HttpServletRequest } from '../../../../../../javax/servlet/http/HttpServletRequest.js';
//not GWT import const HttpServletRequest

import { PageContext } from '../../../../../../javax/servlet/jsp/PageContext.js';
//not GWT import const PageContext

import { StoreFrontViewFactory } from '../../../../../../org/allbinary/business/context/modules/storefront/StoreFrontViewFactory.js';
//not GWT import const StoreFrontViewFactory

import { RequestParams } from '../../../../../../org/allbinary/logic/communication/http/request/RequestParams.js';
//not GWT import const RequestParams

import { WeblisketSession } from '../../../../../../org/allbinary/logic/communication/http/request/session/WeblisketSession.js';
//not GWT import const WeblisketSession

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

import { SearchRequest } from '../../../../../../org/allbinary/logic/control/search/SearchRequest.js';
//not GWT import const SearchRequest

import { LogConfigTypeFactory } from '../../../../../../org/allbinary/logic/communication/log/config/type/LogConfigTypeFactory.js';
//not GWT import const LogConfigTypeFactory

import { LogConfigTypes } from '../../../../../../org/allbinary/logic/communication/log/config/type/LogConfigTypes.js';
//not GWT import const LogConfigTypes

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { TransformHttpRequestDocument } from './TransformHttpRequestDocument.js';
//sameFolderImports - not GWT import - same folder const TransformHttpRequestDocument

export class TransformStoreDocument extends TransformHttpRequestDocument {
        

    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 2 ? 0 : args.length === 1 ? 1 : -1;
    const superArguments = (args: any[], index: number): any[] => {
        
            if(index === 0) {
            const pageContext = args[0];
            const weblisketSession = args[1];
            return [pageContext, weblisketSession];
            }
        
            if(index === 1) {
            const searchRequest = args[0];
            return [searchRequest];
            }
        
            return []; };
        //@ts-ignore
        super(...superArguments(args, index));if(index === 0) {
            
            this.constructor$TransformStoreDocument$0(args[0], args[1]);
            
        }
        else if(index === 1) {
            
            this.constructor$TransformStoreDocument$1(args[0]);
            
        }
        
    }
    
    private constructor$TransformStoreDocument$0(pageContext: PageContext, weblisketSession: WeblisketSession): void {
        

                            //For kotlin this is before the body of the constructor.
                    

 try { 
    let storeName: string = weblisketSession!.getStoreName()!;;
    

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.VIEW))
                        
                                    {
                                    this.logUtil!.putF("Using Session StoreName: " +storeName, this, this.commonStrings!.CONSTRUCTOR);
    

                                    }
                                
this.getBaseNode()!.appendChild(StoreFrontViewFactory.getInstance(storeName)!.toXmlNode(this.getDoc()));
    
this.getBaseNode()!.appendChild(new RequestParams(pageContext!.getRequest() as HttpServletRequest).toXmlNode(this.getDoc()));
    
 }
 catch (caught: any) {
 {
  const e = caught;
  

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.VIEWERROR))
                        
                                    {
                                    this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CONSTRUCTOR, e);
    

                                    }
                                



                            throw e;
                    

 }
   }
 

    }
    
    private constructor$TransformStoreDocument$1(searchRequest: SearchRequest): void {
        

                            //For kotlin this is before the body of the constructor.
                    

 try { this.getBaseNode()!.appendChild(StoreFrontViewFactory.getInstance(searchRequest!.getStoreFront()!.getName())!.toXmlNode(this.getDoc()));
    
this.getBaseNode()!.appendChild(searchRequest!.getParams()!.getParamsNode(this.getDoc()));
    
 }
 catch (caught: any) {
 {
  const e = caught;
  

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.VIEWERROR))
                        
                                    {
                                    this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CONSTRUCTOR, e);
    

                                    }
                                



                            throw e;
                    

 }
   }
 

    }
    
}

