#include <iostream>
using namespace std;

int main (){
    int n, x, a[1001];
    cin >> n;

    for (int i = 0; i < n; i++)
        cin >> a[i];
        cin >> x;

    int k = 0;
    for ( int i = 0; i < n; i++ )
    if (a[i] != x)
        a[k++] = a[i];
        cout << k << endl;

    if (k > 0) {
        for (int i = 0; i < k; i++)
        cout << a[i] << " ";
        cout << endl;

    }
    return 0;
}