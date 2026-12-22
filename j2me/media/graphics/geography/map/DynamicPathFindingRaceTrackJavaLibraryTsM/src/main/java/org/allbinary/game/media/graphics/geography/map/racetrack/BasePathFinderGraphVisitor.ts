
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
        
import { GraphPath } from '../../../../../../../../org/jgrapht/GraphPath.js';
//not GWT import const GraphPath

import { SimpleWeightedGraph } from '../../../../../../../../org/jgrapht/graph/SimpleWeightedGraph.js';
//not GWT import const SimpleWeightedGraph

//not plain js import { StringMaker } 
const StringMaker = globalThis.org.allbinary.logic.string.StringMaker;
type StringMaker<T = any, U = any> = typeof StringMaker extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringMaker;

import { BasicGeographicMap } from '../../../../../../../../org/allbinary/media/graphics/geography/map/BasicGeographicMap.js';
//not GWT import const BasicGeographicMap

import { PathFinderGraphVisitorBase } from '../../../../../../../../org/allbinary/media/graphics/geography/pathfinding/PathFinderGraphVisitorBase.js';
//not GWT import const PathFinderGraphVisitorBase

import { PathFindingNode } from '../../../../../../../../org/allbinary/media/graphics/geography/pathfinding/PathFindingNode.js';
//not GWT import const PathFindingNode

//not plain js import { BasicArrayList } 
const BasicArrayList = globalThis.org.allbinary.util.BasicArrayList;
type BasicArrayList<T = any, U = any> = typeof BasicArrayList extends abstract new (...args: any[]) => infer Instance ? Instance : typeof BasicArrayList;

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        
function jr$d2s(a: number): string { if (typeof a !== 'number' || !Number.isFinite(a)) return String(a); if (a === 0) return 1 / a < 0 ? '-0.0' : '0.0'; const size = globalThis.Math.abs(a); if (size >= 1e-3 && size < 1e7) { const text = String(a); return text.indexOf('.') < 0 ? text + '.0' : text; } const parts = a.toExponential().split('e'); return (parts[0]!.indexOf('.') < 0 ? parts[0] + '.0' : parts[0]) + 'E' + Number(parts[1]); }

export class BasePathFinderGraphVisitor extends PathFinderGraphVisitorBase {
        

    geographicMapInterface: BasicGeographicMap;

    readonly edgeMinimum: number;

    readonly minPathWeight: number;

    readonly maxPathWeight: number;

public constructor (geographicMapInterface: BasicGeographicMap, edgeMinimum: number, minPathWeight: number, maxPathWeight: number){

            super();
        this.geographicMapInterface= geographicMapInterface;
    
this.edgeMinimum= edgeMinimum;
    
this.minPathWeight= minPathWeight;
    
this.maxPathWeight= maxPathWeight;
    
}


 visit(...args: any[]): any {
    if (args.length === 3) return this.visit$overload1(args[0], args[1], args[2]);
    return (super.visit as any)(...args); }

                //@Throws(Exception.constructor)
            
    public visit$overload1(graph: SimpleWeightedGraph, startPathFindingNodeList: BasicArrayList, endPathFindingNodeList: BasicArrayList){
}


                //@Throws(Exception.constructor)
            
    public fixPath(startPathFindingNodeList: BasicArrayList, endPathFindingNodeList: BasicArrayList, pathList: BasicArrayList){




                        for (
    let index: number = startPathFindingNodeList!.size() -1 | 0;index >= 0; index--)
        {

    let startPathFindingNode: PathFindingNode = startPathFindingNodeList!.get(index) as PathFindingNode;;
    
pathList!.remove(startPathFindingNode!.geographicMapCellPosition);
    
pathList!.addAt(0, startPathFindingNode!.geographicMapCellPosition);
    
}

}


 isValid(...args: any[]): any {
    if (args.length === 1 && args[0] instanceof GraphPath) return this.isValid$overload1(args[0]);
    return (super.isValid as any)(...args); }

    public isValid$overload1(graphPath: GraphPath): boolean{

                        if(graphPath!.getEdgeList()!.size() > this.edgeMinimum && graphPath!.getWeight() < this.maxPathWeight && graphPath!.getWeight() > this.minPathWeight)
                        
                                    {
                                    


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return true;
    

                                    }
                                
                        else {
                            


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return false;
    

                        }
                            
}


 getInvalidReason(...args: any[]): any {
    if (args.length === 1 && args[0] instanceof GraphPath) return this.getInvalidReason$overload1(args[0]);
    return (super.getInvalidReason as any)(...args); }

    public getInvalidReason$overload1(graphPath: GraphPath): string{

    let stringBuffer: StringMaker = new StringMaker();;
    

                        if(graphPath!.getEdgeList()!.size() < this.edgeMinimum)
                        
                                    {
                                    stringBuffer!.append("Ignoring Small: " +graphPath!.getEdgeList()!.size());
    

                                    }
                                

                        if(graphPath!.getWeight() <= this.minPathWeight)
                        
                                    {
                                    stringBuffer!.append(" Low Weighted Path: " +jr$d2s(graphPath!.getWeight()));
    

                                    }
                                

                        if(graphPath!.getWeight() >= this.maxPathWeight)
                        
                                    {
                                    stringBuffer!.append(" To High Weighted Path: " +jr$d2s(graphPath!.getWeight()));
    

                                    }
                                



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return stringBuffer!.toString();;
    
}


}

