class Method1{
  //static method
    static void demo(){
    System.out.println("Hello Method");
    }
//non static method
    void demo1(){
    System.out.print("Hello Demo1");
    }
    

    public static void main(String[]args){
    demo();
    Method1 obj=new Method1();
    obj.demo1();
}
}