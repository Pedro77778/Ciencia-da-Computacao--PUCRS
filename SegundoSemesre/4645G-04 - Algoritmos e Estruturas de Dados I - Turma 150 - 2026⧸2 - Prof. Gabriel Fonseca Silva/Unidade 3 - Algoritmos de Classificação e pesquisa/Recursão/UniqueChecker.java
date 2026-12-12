public class UniqueChecker 
{
    public static boolean isUnique(int[] arr, int begin, int end) 
    {
        if (begin >= end)
            return true;
        if (!isUnique(arr, begin, end - 1))
            return false;
        if (!isUnique(arr, begin + 1, end))
            return false;
        return arr[begin] != arr[end];
    }

    public static boolean isUniqueNonRecursive(int[] arr, int begin, int end) 
    {
        if (begin >= end) 
            return true;
        for (int i = begin; i < end; i++) 
        {
            for (int j = i + 1; j <= end; j++) 
            {
                if (arr[i] == arr[j]) return false;
            }
        }
        return true;
    }

    public static void main(String[] args) 
    {
        int[] arr1 = {1, 2, 3, 4, 5};
        int[] arr2 = {1, 2, 3, 4, 1};

        System.out.println(isUnique(arr1, 0, arr1.length - 1)); // true
        System.out.println(isUnique(arr2, 0, arr2.length - 1)); // false

        System.out.println(isUniqueNonRecursive(arr1, 0, arr1.length - 1)); // true
        System.out.println(isUniqueNonRecursive(arr2, 0, arr2.length - 1)); // false
    }
}
