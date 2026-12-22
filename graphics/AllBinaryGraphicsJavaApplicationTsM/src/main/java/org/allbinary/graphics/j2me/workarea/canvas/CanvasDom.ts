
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

        


            import { Object } from '../../../../../../java/lang/Object.js';
        
            import { Exception } from '../../../../../../java/lang/Exception.js';
        
            import { Integer } from '../../../../../../java/lang/Integer.js';
        
import { HashMap } from '../../../../../../java/util/HashMap.js';
//not GWT import const HashMap

import { VectorCenterGenerator } from '../../../../../../org/allbinary/animation/vector/VectorCenterGenerator.js';
//not GWT import const VectorCenterGenerator

import { DomHelper } from '../../../../../../org/allbinary/dom/DomHelper.js';
//not GWT import const DomHelper

import { GPoint } from '../../../../../../org/allbinary/graphics/GPoint.js';
//not GWT import const GPoint

import { GraphicsStrings } from '../../../../../../org/allbinary/graphics/GraphicsStrings.js';
//not GWT import const GraphicsStrings

import { PointFactory } from '../../../../../../org/allbinary/graphics/PointFactory.js';
//not GWT import const PointFactory

import { WorkAreaJPanel } from '../../../../../../org/allbinary/graphics/j2me/workarea/WorkAreaJPanel.js';
//not GWT import const WorkAreaJPanel

import { GraphicItemFactory } from '../../../../../../org/allbinary/graphics/j2me/workarea/tools/GraphicItemFactory.js';
//not GWT import const GraphicItemFactory

import { GraphicItemInterface } from '../../../../../../org/allbinary/graphics/j2me/workarea/tools/GraphicItemInterface.js';
//not GWT import const GraphicItemInterface

import { LinesGraphicItem } from '../../../../../../org/allbinary/graphics/j2me/workarea/tools/LinesGraphicItem.js';
//not GWT import const LinesGraphicItem

//not plain js import { StdUtil } 
const StdUtil = globalThis.org.allbinary.logic.StdUtil;
type StdUtil<T = any, U = any> = typeof StdUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StdUtil;

//not plain js import { BasicArrayList } 
const BasicArrayList = globalThis.org.allbinary.util.BasicArrayList;
type BasicArrayList<T = any, U = any> = typeof BasicArrayList extends abstract new (...args: any[]) => infer Instance ? Instance : typeof BasicArrayList;

import { Node } from '../../../../../../org/w3c/dom/Node.js';
//not GWT import const Node

import { Document } from '../../../../../../org/w3c/dom/Document.js';
//not GWT import const Document

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { IntegerDimension } from './IntegerDimension.js';
//sameFolderImports - not GWT import - same folder const IntegerDimension
import { Grid } from './Grid.js';
//sameFolderImports - not GWT import - same folder const Grid
import { CanvasJPanel } from './CanvasJPanel.js';
//sameFolderImports - not GWT import - same folder const CanvasJPanel

function jr$bool(a: any): any { return typeof a !== 'object' && a !== undefined ? a : a == null ? jr$null() : a.booleanValue ? a.booleanValue() : a.valueOf(); }
function jr$btext(a: any, unbox: any, text: any): string { return a == null ? 'null' : text ? text(unbox(a)) : String(unbox(a)); }
function jr$d2s(a: number): string { if (typeof a !== 'number' || !Number.isFinite(a)) return String(a); if (a === 0) return 1 / a < 0 ? '-0.0' : '0.0'; const size = globalThis.Math.abs(a); if (size >= 1e-3 && size < 1e7) { const text = String(a); return text.indexOf('.') < 0 ? text + '.0' : text; } const parts = a.toExponential().split('e'); return (parts[0]!.indexOf('.') < 0 ? parts[0] + '.0' : parts[0]) + 'E' + Number(parts[1]); }
function jr$int(a: any): any { return typeof a !== 'object' && a !== undefined ? a : a == null ? jr$null() : a.intValue(); }
function jr$null(): never { throw new TypeError('null'); }
function jr$num(a: any): any { return typeof a !== 'object' && a !== undefined ? a : a == null ? jr$null() : a.doubleValue ? a.doubleValue() : a.longValue ? a.longValue() : a.valueOf(); }
function jr$scmp(a: any, b: any): number { const size = globalThis.Math.min(a.length, b.length); for (let i = 0; i < size; i++) { const c = a.charCodeAt(i) - b.charCodeAt(i); if (c !== 0) return c; } return a.length - b.length; }

export class CanvasDom
            extends Object
         {
        

    public static readonly FRAME: string = "frame";

    public static readonly ROTATE: string = "rotate";

    public static readonly SIZE: string = "size";

    public static readonly X: string = "X";

    public static readonly Y: string = "Y";

    public static readonly ZOOM: string = "zoom";

    public static readonly GRID: string = "grid";

    public static readonly ENABLED: string = "enabled";

    public static readonly POSSIBLE: string = "possible";

    public static readonly GRAPHICITEMS: string = "graphicItems";

    public static readonly REAL_SIZE: string = "realSize";

    private readonly graphicsStrings: GraphicsStrings = GraphicsStrings.getInstance()!;

    private graphicItemHashMap: HashMap<any, any>;

    private angle: number= 0.0;

    private dimension: IntegerDimension;

    private grid: Grid;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 1 && !/number|string|boolean|bigint|undefined/.test(typeof args[0]) ? 0 : args.length === 1 && args[0] instanceof CanvasJPanel ? 1 : args.length === 1 && (args[0] == null || !/number|string|boolean|bigint|undefined/.test(typeof args[0])) ? 0 : args.length === 1 && (args[0] == null || args[0] instanceof CanvasJPanel) ? 1 : args.length === 1 ? 0 : -1;
    super();if(index === 0) {
            
            this.constructor$CanvasDom$0(args[0]);
            
        }
        else if(index === 1) {
            
            this.constructor$CanvasDom$1(args[0]);
            
        }
        
    }
    
    private constructor$CanvasDom$0(canvasNode: Node): void {
        this.grid= new Grid();
    
this.grid.grid= PointFactory.getInstance()!.createXY(0, 0);
    
this.dimension= new IntegerDimension(0, 0);
    

    let name: string = canvasNode!.getNodeName()!;;
    

                        if(jr$scmp(name, CanvasDom.FRAME) == 0)
                        
                                    {
                                    this.graphicItemHashMap= StdUtil.getInstance()!.createHashMap();
    

    let angleNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.ROTATE, canvasNode!.getChildNodes())!;;
    

    let angleTextNode: Node = angleNode!.getFirstChild()!;;
    

    let angle: number = jr$num(Number(angleTextNode!.getNodeValue()));;
    
this.setAngle(angle);
    

    let sizeNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.SIZE, canvasNode!.getChildNodes())!;;
    

    let xNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.X, sizeNode!.getChildNodes())!;;
    

    let xTextNode: Node = xNode!.getFirstChild()!;;
    

    let x: number = jr$int(new Integer(xTextNode!.getNodeValue()));;
    

    let yNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.Y, sizeNode!.getChildNodes())!;;
    

    let yTextNode: Node = yNode!.getFirstChild()!;;
    

    let y: number = jr$int(new Integer(yTextNode!.getNodeValue()));;
    
this.setWorkArea(x, y);
    

    let zoomNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.ZOOM, canvasNode!.getChildNodes())!;;
    

    let zoomTextNode: Node = zoomNode!.getFirstChild()!;;
    
this.grid.setZoom(jr$int(new Integer(zoomTextNode!.getNodeValue())));
    

    let gridNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.GRID, canvasNode!.getChildNodes())!;;
    

    let gridSizeNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.SIZE, gridNode!.getChildNodes())!;;
    

    let gridXNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.X, gridSizeNode!.getChildNodes())!;;
    

    let gridXTextNode: Node = gridXNode!.getFirstChild()!;;
    

    let gridX: number = jr$int(new Integer(gridXTextNode!.getNodeValue()));;
    

    let gridYNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.Y, gridSizeNode!.getChildNodes())!;;
    

    let gridYTextNode: Node = gridYNode!.getFirstChild()!;;
    

    let gridY: number = jr$int(new Integer(gridYTextNode!.getNodeValue()));;
    
this.setGrid(gridX, gridY);
    

    let enableNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.ENABLED, gridNode!.getChildNodes())!;;
    

    let enableTextNode: Node = enableNode!.getFirstChild()!;;
    
this.grid.showGrid(jr$bool(('true' === (enableTextNode!.getNodeValue()).toLowerCase())));
    

    let possibleNode: Node = DomHelper.getInstance()!.searchNodeList$overload1(CanvasDom.POSSIBLE, gridNode!.getChildNodes())!;;
    

    let possibleTextNode: Node = possibleNode!.getFirstChild()!;;
    
this.grid.isGridPossible= jr$bool(('true' === (possibleTextNode!.getNodeValue()).toLowerCase()));
    

    let graphicItemNodeList: BasicArrayList = DomHelper.getInstance()!.getChildrenWithoutTextNodes(CanvasDom.GRAPHICITEMS, canvasNode!.getChildNodes())!;;
    

                        if(graphicItemNodeList != 
                                    null
                                )
                        
                                    {
                                    this.graphicItemHashMap= GraphicItemFactory.getInstance$overload1()!.getInstance$overload3(graphicItemNodeList);
    

                                    }
                                

                                    }
                                
                        else {
                            


                            throw new Exception("Frame Element Not Found but Found: " +name);
                    

                        }
                            

    }
    
    private constructor$CanvasDom$1(canvasJPanel: CanvasJPanel): void {
        this.angle= canvasJPanel!.getAngle();
    
this.graphicItemHashMap= canvasJPanel!.getGraphicItemHashMap();
    
this.dimension= canvasJPanel!.getCanvasDimension();
    
this.grid= new Grid(canvasJPanel!.getGrid());
    
this.angle= canvasJPanel!.getAngle();
    

    }
    
    public getAngle(): number{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.angle;
    
}


    public getGraphicItemHashMap(): HashMap<any, any>{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.graphicItemHashMap;
    
}


    public setAngle(angle: number){
this.angle= angle;
    
}


                //@Throws(Exception.constructor)
            
    public setWorkArea(x: number, y: number){
this.setDimension(new IntegerDimension(x, y));
    
}


                //@Throws(Exception.constructor)
            
    public setGrid(gridX: number, gridY: number){
this.grid.grid= PointFactory.getInstance()!.createXY(gridX, gridY);
    
}


    getPointNode(point: GPoint, pointName: string): Node{

    let document: Document = WorkAreaJPanel.getDocument()!;;
    

    let pointNode: Node = document.createElement(pointName) as Node;;
    

    let xNode: Node = document.createElement(CanvasDom.X) as Node;;
    

    let xTextNode: Node = document.createTextNode(Integer.toString(point.getX())) as Node;;
    
xNode!.appendChild(xTextNode);
    

    let yNode: Node = document.createElement(CanvasDom.Y) as Node;;
    

    let yTextNode: Node = document.createTextNode(Integer.toString(point.getY())) as Node;;
    
yNode!.appendChild(yTextNode);
    
pointNode!.appendChild(xNode);
    
pointNode!.appendChild(yNode);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return pointNode;
    
}


                //@Throws(Exception.constructor)
            
    public toDom(): Node{

    let document: Document = WorkAreaJPanel.getDocument()!;;
    

    let frameNode: Node = document.createElement(CanvasDom.FRAME) as Node;;
    

    let angleNode: Node = document.createElement(CanvasDom.ROTATE) as Node;;
    

    let angleTextNode: Node = document.createTextNode(jr$btext(jr$num((this.getAngle())), jr$num, jr$d2s)) as Node;;
    
angleNode!.appendChild(angleTextNode);
    

    let sizeNode: Node = this.getPointNode(PointFactory.getInstance()!.createXY(this.getDimension()!.getWidth(), this.getDimension()!.getHeight()), CanvasDom.SIZE) as Node;;
    

    let zoomNode: Node = document.createElement(CanvasDom.ZOOM) as Node;;
    

    let zoomTextNode: Node = document.createTextNode(jr$btext(jr$int(new Integer(this.getGrid()!.getZoom())), jr$int, null)) as Node;;
    
zoomNode!.appendChild(zoomTextNode);
    

    let gridNode: Node = document.createElement(CanvasDom.GRID) as Node;;
    

    let gridSizeNode: Node = this.getPointNode(this.getGrid()!.grid, CanvasDom.SIZE) as Node;;
    
gridNode!.appendChild(gridSizeNode);
    

    let enableNode: Node = document.createElement(CanvasDom.ENABLED) as Node;;
    

    let enableTextNode: Node = document.createTextNode(jr$btext(jr$bool((this.getGrid()!.isGridOn())), jr$bool, null)) as Node;;
    
enableNode!.appendChild(enableTextNode);
    
gridNode!.appendChild(enableNode);
    

    let possibleNode: Node = document.createElement(CanvasDom.POSSIBLE) as Node;;
    

    let possibleTextNode: Node = document.createTextNode(jr$btext(jr$bool((this.getGrid()!.isGridPossible())), jr$bool, null)) as Node;;
    
possibleNode!.appendChild(possibleTextNode);
    
gridNode!.appendChild(possibleNode);
    

    let realSizeNode: Node = document.createElement(CanvasDom.REAL_SIZE) as Node;;
    

    let vectorCenterGenerator: VectorCenterGenerator = new VectorCenterGenerator();;
    
vectorCenterGenerator!.calculate(this.getGraphicItemHashMap());
    

    let widthNode: Node = document.createElement(this.graphicsStrings!.WIDTH) as Node;;
    

    let widthTextNode: Node = document.createTextNode(Integer.toString(vectorCenterGenerator!.getWidth())) as Node;;
    
widthNode!.appendChild(widthTextNode);
    
realSizeNode!.appendChild(widthNode);
    

    let heightNode: Node = document.createElement(this.graphicsStrings!.HEIGHT) as Node;;
    

    let heightTextNode: Node = document.createTextNode(Integer.toString(vectorCenterGenerator!.getHeight())) as Node;;
    
heightNode!.appendChild(heightTextNode);
    
realSizeNode!.appendChild(heightNode);
    
frameNode!.appendChild(angleNode);
    
frameNode!.appendChild(sizeNode);
    
frameNode!.appendChild(zoomNode);
    
frameNode!.appendChild(gridNode);
    
frameNode!.appendChild(realSizeNode);
    

    let graphicItemNode: Node = document.createElement(CanvasDom.GRAPHICITEMS) as Node;;
    

    let graphicItemArray: any[] = this.getGraphicItemHashMap()!.keys().toArray()!;;
    

    let size: number = graphicItemArray!.length
                ;;
    




                        for (
    let index: number = 0;index < size; index++)
        {

    let item: GraphicItemInterface = this.graphicItemHashMap!.get(graphicItemArray[index]!) as GraphicItemInterface;;
    

                        if(item.getName() == LinesGraphicItem.getStaticName())
                        
                                    {
                                    
                        if(item.isValid())
                        
                                    {
                                    graphicItemNode!.appendChild(item.toDom(this));
    

                                    }
                                

                                    }
                                
}

frameNode!.appendChild(graphicItemNode);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return frameNode;
    
}


    public getDimension(): IntegerDimension{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.dimension;
    
}


    public setDimension(dimension: IntegerDimension){
this.dimension= dimension;
    
}


    public getGrid(): Grid{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.grid;
    
}


}

