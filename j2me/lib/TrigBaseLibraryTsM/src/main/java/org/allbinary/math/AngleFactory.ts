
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

        


            import { Object } from '../../../java/lang/Object.js';
        
            import { RuntimeException } from '../../../java/lang/RuntimeException.js';
        

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

//not plain js import { StringMaker } 
const StringMaker = globalThis.org.allbinary.logic.string.StringMaker;
type StringMaker<T = any, U = any> = typeof StringMaker extends abstract new (...args: any[]) => infer Instance ? Instance : typeof StringMaker;

//not plain js import { CommonPhoneStrings } 
const CommonPhoneStrings = globalThis.org.allbinary.string.CommonPhoneStrings;
type CommonPhoneStrings<T = any, U = any> = typeof CommonPhoneStrings extends abstract new (...args: any[]) => infer Instance ? Instance : typeof CommonPhoneStrings;

//not plain js import { CommonSeps } 
const CommonSeps = globalThis.org.allbinary.string.CommonSeps;
type CommonSeps<T = any, U = any> = typeof CommonSeps extends abstract new (...args: any[]) => infer Instance ? Instance : typeof CommonSeps;

//not plain js import { CommonStrings } 
const CommonStrings = globalThis.org.allbinary.string.CommonStrings;
type CommonStrings<T = any, U = any> = typeof CommonStrings extends abstract new (...args: any[]) => infer Instance ? Instance : typeof CommonStrings;




















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { Angle } from './Angle.js';
//sameFolderImports - not GWT import - same folder const Angle
import { NamedAngle } from './NamedAngle.js';
//sameFolderImports - not GWT import - same folder const NamedAngle
import { FrameUtil } from './FrameUtil.js';
//sameFolderImports - not GWT import - same folder const FrameUtil

export class AngleFactory
            extends Object
         {
        

    private static readonly instance: AngleFactory = new AngleFactory();

    public static getInstance(): AngleFactory{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return AngleFactory.instance;
    
}


    public static main(args: string[]){

    let stringMaker: StringMaker = new StringMaker();;
    

    let angleFactory: AngleFactory = AngleFactory.getInstance()!;;
    




                        for (
    let index: number = 0;index < 360; index++)
        {
stringMaker!.appendint(index)!.append(CommonSeps.getInstance()!.FORWARD_SLASH)!.appendshort(angleFactory!.getClosestDirection(index)!.getValue())!.append(CommonSeps.getInstance()!.NEW_LINE);
    
}

LogUtil.getInstance()!.putF(stringMaker!.toString(), "main", "main");
    
}


    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    public readonly TOTAL_ANGLE: number = 360;

    public readonly QUARTER_TOTAL_ANGLE: number = 90;

    private readonly angleArray: Angle[] = new Array(this.TOTAL_ANGLE).fill(null);

    private readonly NEGATIVE_ONE: number =  -1;

    public readonly NOT_ANGLE: NamedAngle = new NamedAngle(this.NEGATIVE_ONE, CommonStrings.getInstance()!.EMPTY);

    public readonly DOWN: NamedAngle;

    public readonly UP: NamedAngle;

    public readonly LEFT: NamedAngle;

    public readonly RIGHT: NamedAngle;

public constructor (){

            super();
        
    let commonPhoneStrings: CommonPhoneStrings = CommonPhoneStrings.getInstance()!;;
    

    let total: number = (this.angleArray!.length << 16 >> 16);;
    
this.UP= new NamedAngle(0, commonPhoneStrings!.UP);
    
this.angleArray[0]= this.UP;
    




                        for (
    let index: number = 1;index < 90; index++)
        {
this.angleArray[index]= new Angle((index << 16 >> 16));
    
}

this.RIGHT= new NamedAngle(90, commonPhoneStrings!.RIGHT);
    
this.angleArray[90]= this.RIGHT;
    




                        for (
    let index: number = 91;index < 180; index++)
        {
this.angleArray[index]= new Angle((index << 16 >> 16));
    
}

this.DOWN= new NamedAngle(180, commonPhoneStrings!.DOWN);
    
this.angleArray[180]= this.DOWN;
    




                        for (
    let index: number = 181;index < 270; index++)
        {
this.angleArray[index]= new Angle((index << 16 >> 16));
    
}

this.LEFT= new NamedAngle(270, commonPhoneStrings!.LEFT);
    
this.angleArray[270]= this.LEFT;
    




                        for (
    let index: number = 271;index < total; index++)
        {
this.angleArray[index]= new Angle((index << 16 >> 16));
    
}

}


    private readonly frameUtil: FrameUtil = FrameUtil.getInstance()!;

    public getAt(index: number): Angle{

    let adjustedIndex: number = this.frameUtil!.adjustAngleToFrameAngle(index)!;;
    



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.angleArray[adjustedIndex]!;
    
}


    public getClosestDirection(angle: number): Angle{

                        if((angle >= 315 && angle < 360) || (angle >= 0 && angle < 45))
                        
                                    {
                                    


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.UP;
    

                                    }
                                
                             else 
                        if(angle >= 45 && angle < 135)
                        
                                    {
                                    


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.RIGHT;
    

                                    }
                                
                             else 
                        if(angle >= 135 && angle < 225)
                        
                                    {
                                    


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.DOWN;
    

                                    }
                                
                             else 
                        if(angle >= 225 && angle < 315)
                        
                                    {
                                    


                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.LEFT;
    

                                    }
                                



                            throw new RuntimeException();
                    
}


    public getGeneralDirection(): Angle{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.NOT_ANGLE;
    
}


}

