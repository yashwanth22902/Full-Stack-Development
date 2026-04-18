class PolyOverLoading{
   static void demo(int num){
       System.out.println(num);
}
static void demo(float num){
System.out.println(num);
}
public static void main(String[]args){
demo(100);
demo(10.77f);
}
}