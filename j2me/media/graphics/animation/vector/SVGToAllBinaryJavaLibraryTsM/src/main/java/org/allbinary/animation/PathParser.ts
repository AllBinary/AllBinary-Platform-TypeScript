
        /* Generated Code Do Not Modify */

        


            import { Object } from '../../../java/lang/Object.js';
        
            //import { Double } from '../../../java/lang/Double.js';
            const Double = (globalThis.java?.lang?.Double ?? class {}) as typeof globalThis.java.lang.Double;
        
//not plain js import { BasicArrayList } 
const BasicArrayList = globalThis.org.allbinary.util.BasicArrayList;
type BasicArrayList<T = any, U = any> = typeof BasicArrayList extends abstract new (...args: any[]) => infer Instance ? Instance : typeof BasicArrayList;

//not plain js import { BasicArrayListD } 
const BasicArrayListD = globalThis.org.allbinary.util.BasicArrayListD;
type BasicArrayListD<T = any, U = any> = typeof BasicArrayListD extends abstract new (...args: any[]) => infer Instance ? Instance : typeof BasicArrayListD;

//not plain js import { StdUtil } 
const StdUtil = globalThis.org.allbinary.logic.StdUtil;
type StdUtil<T = any, U = any> = typeof StdUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StdUtil;

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { StringBuffer } from './StringBuffer.js';
//sameFolderImports - not GWT import - same folder const StringBuffer
import { FixedPoint } from './FixedPoint.js';
//sameFolderImports - not GWT import - same folder const FixedPoint
import { PGUtil } from './PGUtil.js';
//sameFolderImports - not GWT import - same folder const PGUtil

export class PathParser
            extends Object
         {
        

    static tokenize(d: string): string[]{

    let tokens: BasicArrayList = new BasicArrayListD();;
    

    let sb: StringBuffer = new StringBuffer();;
    




                        for (
    let i: number = 0;i < d.length; i++)
        {

    let c: string = d[i]!;;
    

                        if(c == ' ' || c == ',' || c == '\t' || c == '\n' || c == '\r')
                        
                                    {
                                    
                        if(sb.length() > 0)
                        
                                    {
                                    tokens.add(sb.toString());
    
sb.setLength(0);
    

                                    }
                                

                                    }
                                
                             else 
                        if(c == 'M' || c == 'm' || c == 'L' || c == 'l' || c == 'V' || c == 'v' || c == 'C' || c == 'c' || c == 'Z' || c == 'z')
                        
                                    {
                                    
                        if(sb.length() > 0)
                        
                                    {
                                    tokens.add(sb.toString());
    
sb.setLength(0);
    

                                    }
                                
tokens.add(c.slice(, ).join(''));
    

                                    }
                                
                        else {
                            sb.append(c);
    

                        }
                            
}


                        if(sb.length() > 0)
                        tokens.add(sb.toString());

    let res: string[] = new Array(tokens.size());;
    
tokens.toArrayType(res);
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return res;
    
}


    public static parsePath(d: string, outX: number[], outY: number[], maxPoints: number): number{

    let tokens: string[] = PathParser.tokenize(d)!;;
    

    let count: number[] = [0];;
    

    let fixedPoint: FixedPoint = FixedPoint.getInstance()!;;
    

    let curX: number = 0;let curY: number = 0;;
    

    let startX: number = 0;let startY: number = 0;;
    

    let idx: number = 0;;
    

        while(idx < tokens.length)
        {

    let tok: string = tokens[idx++]!;;
    

    let cmd: string = tok[0]!;;
    

                        if(cmd == 'M' || cmd == 'm')
                        
                                    {
                                    
    let x: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

    let y: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

                        if(cmd == 'm')
                        
                                    {
                                    x= x +curX | 0;
    
y= y +curY | 0;
    

                                    }
                                
curX= x;
    
curY= y;
    
startX= x;
    
startY= y;
    
outX[count[0]]= curX;
    
outY[count[0]]= curY;
    
count[0]= count[0] +1 | 0;
    

                                    }
                                
                             else 
                        if(cmd == 'L' || cmd == 'l')
                        
                                    {
                                    
    let x: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

    let y: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

                        if(cmd == 'l')
                        
                                    {
                                    x= x +curX | 0;
    
y= y +curY | 0;
    

                                    }
                                
curX= x;
    
curY= y;
    
outX[count[0]]= curX;
    
outY[count[0]]= curY;
    
count[0]= count[0] +1 | 0;
    

                                    }
                                
                             else 
                        if(cmd == 'V' || cmd == 'v')
                        
                                    {
                                    
    let y: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

                        if(cmd == 'v')
                        
                                    {
                                    y= y +curY | 0;
    

                                    }
                                
curY= y;
    
outX[count[0]]= curX;
    
outY[count[0]]= curY;
    
count[0]= count[0] +1 | 0;
    

                                    }
                                
                             else 
                        if(cmd == 'C' || cmd == 'c')
                        
                                    {
                                    
    let x1: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

    let y1: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

    let x2: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

    let y2: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

    let x3: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

    let y3: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

                        if(cmd == 'c')
                        
                                    {
                                    x1= x1 +curX | 0;
    
y1= y1 +curY | 0;
    
x2= x2 +curX | 0;
    
y2= y2 +curY | 0;
    
x3= x3 +curX | 0;
    
y3= y3 +curY | 0;
    

                                    }
                                
PGUtil.getInstance()!.flattenCubicBezier(curX, curY, x1, y1, x2, y2, x3, y3, outX, outY, count, maxPoints);
    
curX= x3;
    
curY= y3;
    

                                    }
                                
                             else 
                        if(cmd == 'Z' || cmd == 'z')
                        
                                    {
                                    curX= startX;
    
curY= startY;
    
outX[count[0]]= curX;
    
outY[count[0]]= curY;
    
count[0]= count[0] +1 | 0;
    

                                    }
                                

        while(idx < tokens.length &&  !PathParser.isCommand(tokens[idx]!))
        {

                        if(cmd == 'M' || cmd == 'm' || cmd == 'L' || cmd == 'l')
                        
                                    {
                                    
    let x: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

    let y: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

                        if(cmd == 'm' || cmd == 'l')
                        
                                    {
                                    x= x +curX | 0;
    
y= y +curY | 0;
    

                                    }
                                
curX= x;
    
curY= y;
    
outX[count[0]]= curX;
    
outY[count[0]]= curY;
    
count[0]= count[0] +1 | 0;
    

                                    }
                                
                             else 
                        if(cmd == 'V' || cmd == 'v')
                        
                                    {
                                    
    let y: number = fixedPoint!.toFixed(Double.parseDouble(tokens[idx++]!))!;;
    

                        if(cmd == 'v')
                        
                                    {
                                    y= y +curY | 0;
    

                                    }
                                
curY= y;
    
outX[count[0]]= curX;
    
outY[count[0]]= curY;
    
count[0]= count[0] +1 | 0;
    

                                    }
                                
}

}




                        //if statement needs to be on the same line and ternary does not work the same way.
                        return count[0]!;
    
}


    static isCommand(tok: string): boolean{

    let c: string = tok[0]!;;
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return "MmLlVvCcZz".indexOf(c) >= 0;
    
}


}

