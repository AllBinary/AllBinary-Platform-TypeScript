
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

        


            import { Exception } from '../../../java/lang/Exception.js';
        
            import { Float } from '../../../java/lang/Float.js';
        
//not plain js import { BasicArrayList } 
const BasicArrayList = globalThis.org.allbinary.util.BasicArrayList;
type BasicArrayList<T = any, U = any> = typeof BasicArrayList extends abstract new (...args: any[]) => infer Instance ? Instance : typeof BasicArrayList;

//not plain js import { BasicArrayListD } 
const BasicArrayListD = globalThis.org.allbinary.util.BasicArrayListD;
type BasicArrayListD<T = any, U = any> = typeof BasicArrayListD extends abstract new (...args: any[]) => infer Instance ? Instance : typeof BasicArrayListD;

import { StoreFrontFactory } from '../../../org/allbinary/business/context/modules/storefront/StoreFrontFactory.js';
//not GWT import const StoreFrontFactory

import { StoreFrontInterface } from '../../../org/allbinary/business/context/modules/storefront/StoreFrontInterface.js';
//not GWT import const StoreFrontInterface

import { EntryData } from '../../../org/allbinary/business/entry/EntryData.js';
//not GWT import const EntryData

import { StreetAddress } from '../../../org/allbinary/business/user/address/StreetAddress.js';
//not GWT import const StreetAddress

import { BasketInterface } from '../../../org/allbinary/business/user/commerce/inventory/basket/BasketInterface.js';
//not GWT import const BasketInterface

import { OrderInterface } from '../../../org/allbinary/business/user/commerce/inventory/order/OrderInterface.js';
//not GWT import const OrderInterface

import { Money } from '../../../org/allbinary/business/user/commerce/money/Money.js';
//not GWT import const Money

import { TaxFactory } from '../../../org/allbinary/business/user/commerce/money/tax/TaxFactory.js';
//not GWT import const TaxFactory

import { ShippingMethods } from '../../../org/allbinary/business/user/commerce/shipping/ShippingMethods.js';
//not GWT import const ShippingMethods

import { ShippingMethodsData } from '../../../org/allbinary/business/user/commerce/shipping/ShippingMethodsData.js';
//not GWT import const ShippingMethodsData

import { ShippingInterface } from '../../../org/allbinary/business/user/commerce/shipping/modules/ShippingInterface.js';
//not GWT import const ShippingInterface

import { StreetAddressesEntityInterface } from '../../../org/allbinary/data/tables/user/address/StreetAddressesEntityInterface.js';
//not GWT import const StreetAddressesEntityInterface

import { ShippingAddressesEntityFactory } from '../../../org/allbinary/data/tables/user/address/shipping/ShippingAddressesEntityFactory.js';
//not GWT import const ShippingAddressesEntityFactory

import { DomNodeInterface } from '../../../org/allbinary/data/tree/dom/DomNodeInterface.js';
//not GWT import const DomNodeInterface

import { ModDomHelper } from '../../../org/allbinary/data/tree/dom/ModDomHelper.js';
//not GWT import const ModDomHelper

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

import { TransformInfoInterface } from '../../../org/allbinary/logic/visual/transform/info/TransformInfoInterface.js';
//not GWT import const TransformInfoInterface

import { Document } from '../../../org/w3c/dom/Document.js';
//not GWT import const Document

import { Node } from '../../../org/w3c/dom/Node.js';
//not GWT import const Node

import { HttpStoreComponentView } from '../../../views/business/context/modules/storefront/HttpStoreComponentView.js';
//not GWT import const HttpStoreComponentView

import { LogConfigTypeFactory } from '../../../org/allbinary/logic/communication/log/config/type/LogConfigTypeFactory.js';
//not GWT import const LogConfigTypeFactory

import { LogConfigTypes } from '../../../org/allbinary/logic/communication/log/config/type/LogConfigTypes.js';
//not GWT import const LogConfigTypes

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        
function jr$btext(a: any, unbox: any, text: any): string { return a == null ? 'null' : text ? text(unbox(a)) : String(unbox(a)); }
function jr$d2s(a: number): string { if (typeof a !== 'number' || !Number.isFinite(a)) return String(a); if (a === 0) return 1 / a < 0 ? '-0.0' : '0.0'; const size = globalThis.Math.abs(a); if (size >= 1e-3 && size < 1e7) { const text = String(a); return text.indexOf('.') < 0 ? text + '.0' : text; } const parts = a.toExponential().split('e'); return (parts[0]!.indexOf('.') < 0 ? parts[0] + '.0' : parts[0]) + 'E' + Number(parts[1]); }
function jr$f2s(a: number): string { if (typeof a !== 'number' || !Number.isFinite(a)) return String(a); const value = globalThis.Math.fround(a); if (value === 0) return jr$d2s(value); for (let digits = 1; digits < 9; digits++) { const next = Number(value.toPrecision(digits)); if (globalThis.Math.fround(next) === value) return jr$d2s(next); } return jr$d2s(Number(value.toPrecision(9))); }
function jr$null(): never { throw new TypeError('null'); }
function jr$num(a: any): any { return typeof a !== 'object' && a !== undefined ? a : a == null ? jr$null() : a.doubleValue ? a.doubleValue() : a.longValue ? a.longValue() : a.valueOf(); }

export class ShippingMethodsView extends HttpStoreComponentView implements DomNodeInterface {
        

    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    private shippingMethods: ShippingMethods;

    private storeFrontInterface: StoreFrontInterface;

public constructor (transformInfoInterface: TransformInfoInterface){
            super(transformInfoInterface);
                    

                            //For kotlin this is before the body of the constructor.
                    
this.storeFrontInterface= StoreFrontFactory.getInstance(this.getTransformInfoInterface()!.getStoreName());
    
this.shippingMethods= new ShippingMethods(this.abeClientInformation, this.storeFrontInterface);
    
}


                //@Throws(Exception.constructor)
            
    public toXmlNode(document: Document): Node{

 try { 
    let shippingMethodsNode: Node = document.createElement(ShippingMethodsData.SHIPPINGMETHODSORDERSUMMARIES)!;;
    

    let order: OrderInterface = this.getWeblisketSession()!.getOrder()!;;
    

    let basket: BasketInterface = this.getWeblisketSession()!.getOrder()!.getBasket()!;;
    

    let shippingAddressesEntityInterface: StreetAddressesEntityInterface = ShippingAddressesEntityFactory.getInstance$overload1()!.getInstance$overload2(this.getWeblisketSession()!.getUserName())!;;
    

    let streetAddress: StreetAddress = shippingAddressesEntityInterface!.getDefault()!;;
    

    let shippingVector: BasicArrayList = this.shippingMethods!.get()!;;
    

    let size: number = shippingVector!.size()!;;
    




                        for (
    let index: number = 0;index < size; index++)
        {

    let shippingMethodNode: Node = document.createElement(ShippingMethodsData.SHIPPINGMETHODORDERSUMMARY)!;;
    

    let shipping: ShippingInterface = shippingVector!.get(index) as ShippingInterface;;
    

    let shippingView: DomNodeInterface = shipping as DomNodeInterface;;
    
shippingMethodNode!.appendChild(shippingView!.toXmlNode(document));
    

    let shippingCost: Money = shipping.getCost(order)!;;
    

    let subTotal: Money = basket.getSubTotal()!;;
    

    let taxRate: number = TaxFactory.getInstance$overload1()!.getInstance$overload2(this.abeClientInformation, this.storeFrontInterface)!.getTaxRate(streetAddress, this.storeFrontInterface)!;;
    

    let tax: Money = new Money();;
    

    let total: Money = new Money();;
    
total.add$overload2(shippingCost!.toString());
    
total.add$overload2(subTotal!.toString());
    
tax.add$overload2(total.toString());
    
tax.multiply$overload1(taxRate);
    
total.add$overload2(tax.toString());
    
shippingMethodNode!.appendChild(ModDomHelper.createNameValueNodes$overload2(document, ShippingMethodsData.SHIPPINGCOST, shippingCost!.toString()));
    
shippingMethodNode!.appendChild(ModDomHelper.createNameValueNodes$overload2(document, ShippingMethodsData.TAXRATE, jr$btext(jr$num(taxRate), jr$num, jr$f2s)));
    
shippingMethodNode!.appendChild(ModDomHelper.createNameValueNodes$overload2(document, ShippingMethodsData.SUBTOTAL, subTotal!.toString()));
    
shippingMethodNode!.appendChild(ModDomHelper.createNameValueNodes$overload2(document, ShippingMethodsData.TAX, tax.toString()));
    
shippingMethodNode!.appendChild(ModDomHelper.createNameValueNodes$overload2(document, ShippingMethodsData.TOTAL, total.toString()));
    
shippingMethodNode!.appendChild(ModDomHelper.createNameValueNodes$overload2(document, EntryData.getInstance()!.DEFAULT, this.shippingMethods!.getDefault()!.getName()));
    
shippingMethodsNode!.appendChild(shippingMethodNode);
    
}




                        //if statement needs to be on the same line and ternary does not work the same way.
                        return shippingMethodsNode;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.XSLLOGGINGERROR))
                        
                                    {
                                    this.logUtil!.put(this.commonStrings!.FAILURE, this, "toXmlNode", e);
    

                                    }
                                



                            throw e;
                    

 }
   }
 
}


    public addDomNodeInterfaces(){
this.addDomNodeInterface(this as DomNodeInterface);
    
}


    public view(): string{

 try { this.addDomNodeInterfaces();
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return super.view();;
    
 }
 catch (caught: any) {
 {
  const e = caught;
  

    let error: string = "Failed to view ShippingMethods";;
    

                        if(LogConfigTypes.LOGGING.contains(LogConfigTypeFactory.getInstance()!.TAGHELPERERROR))
                        
                                    {
                                    this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "view()", e);
    

                                    }
                                



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return error;
    

 }
   }
 
}


}

