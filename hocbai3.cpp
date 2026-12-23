#include <iostream>
using namespace std;

int main() {
    int n, x, a[1001];
    cin >> n;

    for (int i = 0; i < n; i++)
        cin >> a[i];
        cin >> x;
    int i = n - 1;
    while (i >= 0 && a[i] > x ) {
        a[i + 1] = a[i];
        i--;
    }
    a[i + 1] = x;
    n++;

    for(int j = 0; j < n; j++)
    cout << a[j] << " ";
    cout << endl;

    return 0;
}