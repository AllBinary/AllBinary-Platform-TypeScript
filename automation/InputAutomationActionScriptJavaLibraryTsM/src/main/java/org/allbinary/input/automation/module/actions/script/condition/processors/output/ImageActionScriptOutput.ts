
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

        


            import { Exception } from '../../../../../../../../../../java/lang/Exception.js';
        
            import { Long } from '../../../../../../../../../../java/lang/Long.js';
        
import { HashMap } from '../../../../../../../../../../java/util/HashMap.js';
//not GWT import const HashMap

import { DomNodeHelper } from '../../../../../../../../../../org/allbinary/data/tree/dom/DomNodeHelper.js';
//not GWT import const DomNodeHelper

import { DomSearchHelper } from '../../../../../../../../../../org/allbinary/data/tree/dom/DomSearchHelper.js';
//not GWT import const DomSearchHelper

import { ModDomHelper } from '../../../../../../../../../../org/allbinary/data/tree/dom/ModDomHelper.js';
//not GWT import const ModDomHelper

//not plain js import { StdUtil } 
const StdUtil = globalThis.org.allbinary.logic.StdUtil;
type StdUtil<T = any, U = any> = typeof StdUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StdUtil;

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

//not plain js import { StringMaker } 
const StringMaker = globalThis.org.allbinary.logic.string.StringMaker;
type StringMaker<T = any, U = any> = typeof StringMaker extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringMaker;

import { Document } from '../../../../../../../../../../org/w3c/dom/Document.js';
//not GWT import const Document

import { Node } from '../../../../../../../../../../org/w3c/dom/Node.js';
//not GWT import const Node

import { NodeList } from '../../../../../../../../../../org/w3c/dom/NodeList.js';
//not GWT import const NodeList

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { BasicProfileActionScriptOutput } from './BasicProfileActionScriptOutput.js';
//sameFolderImports - not GWT import - same folder const BasicProfileActionScriptOutput
import { ImageActionScriptOutputInterface } from './ImageActionScriptOutputInterface.js';
//sameFolderImports - not GWT import - same folder const ImageActionScriptOutputInterface
import { ImageTypes } from './ImageTypes.js';
//sameFolderImports - not GWT import - same folder const ImageTypes
import { ImageActionScriptOutputJPanel } from './ImageActionScriptOutputJPanel.js';
//sameFolderImports - not GWT import - same folder const ImageActionScriptOutputJPanel
import { ImageActionScriptOutputData } from './ImageActionScriptOutputData.js';
//sameFolderImports - not GWT import - same folder const ImageActionScriptOutputData
import { ImageActionScriptOutputProcessor } from './ImageActionScriptOutputProcessor.js';
//sameFolderImports - not GWT import - same folder const ImageActionScriptOutputProcessor

function jr$bool(a: any): any { return typeof a !== 'object' && a !== undefined ? a : a == null ? jr$null() : a.booleanValue ? a.booleanValue() : a.valueOf(); }
function jr$null(): never { throw new TypeError('null'); }
function jr$scmp(a: any, b: any): number { const size = globalThis.Math.min(a.length, b.length); for (let i = 0; i < size; i++) { const c = a.charCodeAt(i) - b.charCodeAt(i); if (c !== 0) return c; } return a.length - b.length; }

export class ImageActionScriptOutput extends BasicProfileActionScriptOutput implements ImageActionScriptOutputInterface {
        

    private static readonly NAME: string = "Captures";

    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    private saved: boolean = false;

    private display: boolean = false;

    private imageTypes: ImageTypes;

    private actionScriptOutputJPanel: ImageActionScriptOutputJPanel;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 1 ? 0 : args.length === 0 ? 1 : -1;
    const superArguments = (args: any[], index: number): any[] => {
        
            if(index === 0) {
            const node = args[0];
            return [ImageActionScriptOutput.NAME, node];
            }
        
            if(index === 1) {
            return [ImageActionScriptOutput.NAME];
            }
        
            return []; };
        //@ts-ignore
        super(...superArguments(args, index));if(index === 0) {
            
            this.constructor$ImageActionScriptOutput$0(args[0]);
            
        }
        else if(index === 1) {
            
            this.constructor$ImageActionScriptOutput$1();
            
        }
        
    }
    
    private constructor$ImageActionScriptOutput$0(node: Node): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.logUtil!.putF(this.commonStrings!.START, this, this.commonStrings!.CONSTRUCTOR);
    

    let actionNode: Node = DomSearchHelper.getNode(ImageActionScriptOutputData.NAME, node.getChildNodes())!;;
    

                        if(actionNode != 
                                    null
                                )
                        
                                    {
                                    
    let nodeList: NodeList = actionNode!.getChildNodes()!;;
    




                        for (
    let index: number = 0;index < nodeList!.getLength(); index++)
        {

    let childNode: Node = nodeList!.item(index)!;;
    

                        if(jr$scmp(childNode!.getNodeName(), ImageActionScriptOutputData.SAVE) == 0)
                        
                                    {
                                    
    let booleanString: string = DomNodeHelper.getTextNodeValue$overload1(childNode)!;;
    
this.setSaved(jr$bool(('true' === (booleanString).toLowerCase())));
    

                                    }
                                
                             else 
                        if(jr$scmp(childNode!.getNodeName(), ImageActionScriptOutputData.DISPLAY) == 0)
                        
                                    {
                                    
    let booleanString: string = DomNodeHelper.getTextNodeValue$overload1(childNode)!;;
    
this.setSaved(jr$bool(('true' === (booleanString).toLowerCase())));
    

                                    }
                                
                             else 
                        if(jr$scmp(childNode!.getNodeName(), ImageActionScriptOutputData.TYPES) == 0)
                        
                                    {
                                    this.setImageTypes(new ImageTypes(childNode));
    

                                    }
                                
                        else {
                            


                            throw new Exception("Action Script Output Unknown Node");
                    

                        }
                            
}


                                    }
                                
                        else {
                            


                            throw new Exception("Action Script Output Node Null");
                    

                        }
                            
this.setAllowsChildren(false);
    
this.actionScriptOutputJPanel= new ImageActionScriptOutputJPanel(this);
    

    }
    
    private constructor$ImageActionScriptOutput$1(): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.setImageTypes(new ImageTypes());
    
this.setAllowsChildren(false);
    
this.actionScriptOutputJPanel= new ImageActionScriptOutputJPanel(this);
    

    }
    
    public getActionScriptOutputJPanel(): ImageActionScriptOutputJPanel{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.actionScriptOutputJPanel;
    
}


    public toHashMap(): HashMap<any, any>{

    let hashMap: HashMap<any, any> = StdUtil.getInstance()!.createHashMap()!;;
    
hashMap!.put(ImageActionScriptOutputData.DISPLAY, String(this.isDisplay()));
    
hashMap!.put(ImageActionScriptOutputData.SAVE, String(this.isSaved()));
    
this.logUtil!.putF("HashMap: " +hashMap!.toString(), this, "toHashMap()");
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return hashMap;
    
}


                //@Throws(Exception.constructor)
            
    public toXmlNode(document: Document): Node{

    let node: Node = super.toXmlNode(document)!;;
    

    let newNode: Node = ModDomHelper.createNodeWithValueNodes$overload1(document, ImageActionScriptOutputData.NAME, this.toHashMap())!;;
    
newNode!.appendChild(this.getImageTypes()!.toXmlNode(document));
    
node.appendChild(newNode);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return node;
    
}


                //@Throws(Exception.constructor)
            
    public process(frame: Long){
ImageActionScriptOutputProcessor.process(this, frame);
    
}


    public showDialog(){
this.actionScriptOutputJPanel!.getCapturedImageActionJDialog()!.setVisible(true);
    
}


    public isSaved(): boolean{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.saved;
    
}


    public setSaved(saved: boolean){
this.saved= saved;
    
}


    public isDisplay(): boolean{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.display;
    
}


    public setDisplay(display: boolean){
this.display= display;
    
}


    public future_toString(): string{

    let stringBuffer: StringMaker = new StringMaker();;
    
stringBuffer!.append(" Is Save: ");
    
stringBuffer!.appendboolean(this.isSaved());
    
stringBuffer!.append(" Is Display: ");
    
stringBuffer!.appendboolean(this.isDisplay());
    
stringBuffer!.append(" ");
    
stringBuffer!.append(this.getImageTypes()!.toString());
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return stringBuffer!.toString();;
    
}


    public log(){
this.logUtil!.putF(this.future_toString(), this, "log");
    
}


    public getImageTypes(): ImageTypes{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.imageTypes;
    
}


    public setImageTypes(imageTypes: ImageTypes){
this.imageTypes= imageTypes;
    
}


}

