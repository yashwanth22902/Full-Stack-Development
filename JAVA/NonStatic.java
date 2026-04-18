class NonStatic{
     static int x=100;//class or static
     int y=400;//non-static/instance variable
     public static void main(String[]args){
     //int x=100; local variable
     System.out.println(x);
     //non-static/instance variable can be accessed with object
     NonStatic obj=new NonStatic();//object
     System.out.println(obj.y);
}
}