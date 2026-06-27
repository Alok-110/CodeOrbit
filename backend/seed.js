/**
 * CodeOrbit — Professional Problem Seed
 *
 * Architecture:
 *   startCode   = function signature only (what user sees & edits)
 *   driverCode  = hidden stdin/stdout wrapper with "// SOLUTION" placeholder
 *   referenceSolution = complete working function only (no driver)
 *
 * Before judge0 execution:
 *   finalCode = driverCode.replace("// SOLUTION", userFunction)
 *
 * Run: node seed.js
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
import Problem from "./src/models/problemModel.js";
import User from "./src/models/userModel.js";

dotenv.config();

// ─────────────────────────────────────────────────────────────────────
// PROBLEMS
// ─────────────────────────────────────────────────────────────────────
const PROBLEMS = [

  // ═══════════════════════════════════════════════════════
  // 1. PAIR SUM HUNT  (Two Sum style)
  //    Input:  line1=n, line2=nums, line3=target
  //    Output: "i j" (sorted indices)
  // ═══════════════════════════════════════════════════════
  {
    title: "Pair Sum Hunt",
    description: `Given an array of integers and a target value, find the two numbers that add up to the target and return their indices.

You may assume exactly one solution exists. Return the indices in ascending order.

**Example:**
Input: nums = [3, 7, 2, 11], target = 9
Output: [0, 1]  (nums[0] + nums[1] = 3 + 7 = 9)

**Constraints:**
- 2 ≤ nums.length ≤ 10⁴
- -10⁹ ≤ nums[i] ≤ 10⁹
- Exactly one valid answer exists`,
    difficulty: "easy",
    tags: ["array"],
    visibleTestCases: [
      { input: "4\n2 7 11 15\n9",  output: "0 1", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
      { input: "3\n3 2 4\n6",       output: "1 2", explanation: "nums[1] + nums[2] = 2 + 4 = 6" },
      { input: "2\n3 3\n6",         output: "0 1", explanation: "nums[0] + nums[1] = 3 + 3 = 6" },
    ],
    hiddenTestCases: [
      { input: "4\n1 2 3 4\n7",     output: "2 3" },
      { input: "5\n0 4 3 0 5\n0",   output: "0 3" },
      { input: "6\n-3 4 3 90 -1 8\n0", output: "0 2" },
      { input: "3\n1 8 5\n6",        output: "0 2" },
      { input: "4\n10 20 30 40\n50", output: "0 3" },
    ],
    startCode: [
      {
        language: "javascript",
        initialCode:
`/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function pairSumHunt(nums, target) {
    
}`
      },
      {
        language: "python",
        initialCode:
`def pair_sum_hunt(nums: list[int], target: int) -> list[int]:
    pass`
      },
      {
        language: "c++",
        initialCode:
`class Solution {
public:
    vector<int> pairSumHunt(vector<int>& nums, int target) {
        
    }
};`
      },
      {
        language: "java",
        initialCode:
`class Solution {
    public int[] pairSumHunt(int[] nums, int target) {
        
    }
}`
      }
    ],
    driverCode: [
      {
        language: "javascript",
        code:
`const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');
const n = parseInt(lines[0]);
const nums = lines[1].split(' ').map(Number);
const target = parseInt(lines[2]);

// SOLUTION

const result = pairSumHunt(nums, target);
console.log(result[0] + ' ' + result[1]);`
      },
      {
        language: "python",
        code:
`import sys
lines = sys.stdin.read().strip().split('\\n')
n = int(lines[0])
nums = list(map(int, lines[1].split()))
target = int(lines[2])

# SOLUTION

result = pair_sum_hunt(nums, target)
print(result[0], result[1])`
      },
      {
        language: "c++",
        code:
`#include <bits/stdc++.h>
using namespace std;

// SOLUTION

int main() {
    int n; cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    int target; cin >> target;
    Solution sol;
    auto res = sol.pairSumHunt(nums, target);
    cout << res[0] << " " << res[1] << endl;
    return 0;
}`
      },
      {
        language: "java",
        code:
`import java.util.*;
// SOLUTION
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        int[] res = new Solution().pairSumHunt(nums, target);
        System.out.println(res[0] + " " + res[1]);
    }
}`
      }
    ],
    referenceSolution: [
      {
        language: "javascript",
        completeCode:
`function pairSumHunt(nums, target) {
    const map = {};
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map[diff] !== undefined) {
            const a = Math.min(map[diff], i);
            const b = Math.max(map[diff], i);
            return [a, b];
        }
        map[nums[i]] = i;
    }
}`
      },
      {
        language: "python",
        completeCode:
`def pair_sum_hunt(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            a, b = min(seen[diff], i), max(seen[diff], i)
            return [a, b]
        seen[num] = i`
      },
      {
        language: "c++",
        completeCode:
`class Solution {
public:
    vector<int> pairSumHunt(vector<int>& nums, int target) {
        unordered_map<int,int> seen;
        for (int i = 0; i < nums.size(); i++) {
            int diff = target - nums[i];
            if (seen.count(diff)) {
                int a = min(seen[diff], i), b = max(seen[diff], i);
                return {a, b};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`
      },
      {
        language: "java",
        completeCode:
`class Solution {
    public int[] pairSumHunt(int[] nums, int target) {
        Map<Integer,Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];
            if (map.containsKey(diff)) {
                int a = Math.min(map.get(diff), i);
                int b = Math.max(map.get(diff), i);
                return new int[]{a, b};
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // 2. BRACKET GUARDIAN  (Valid Parentheses)
  //    Input:  bracket string
  //    Output: true / false
  // ═══════════════════════════════════════════════════════
  {
    title: "Bracket Guardian",
    description: `A security system validates bracket sequences. Given a string containing only '(', ')', '{', '}', '[' and ']', determine if the sequence is valid.

A sequence is valid if:
- Every opening bracket has a matching closing bracket of the same type
- Brackets are closed in the correct order

**Example:**
Input: s = "({[]})"
Output: true

**Constraints:**
- 1 ≤ s.length ≤ 10⁴
- s consists of bracket characters only`,
    difficulty: "easy",
    tags: ["array"],
    visibleTestCases: [
      { input: "()",      output: "true",  explanation: "Simple valid pair" },
      { input: "()[]{}",  output: "true",  explanation: "Multiple valid pairs" },
      { input: "(]",      output: "false", explanation: "Mismatched types" },
      { input: "([)]",    output: "false", explanation: "Wrong order" },
      { input: "{[]}",    output: "true",  explanation: "Nested brackets" },
    ],
    hiddenTestCases: [
      { input: " ",         output: "true"  },
      { input: "(((",      output: "false" },
      { input: "]",        output: "false" },
      { input: "((()))",   output: "true"  },
      { input: "{[()]}",   output: "true"  },
      { input: "[({})]",   output: "true"  },
      { input: "[({})](]", output: "false" },
    ],
    startCode: [
      {
        language: "javascript",
        initialCode:
`/**
 * @param {string} s
 * @return {boolean}
 */
function bracketGuardian(s) {
    
}`
      },
      {
        language: "python",
        initialCode:
`def bracket_guardian(s: str) -> bool:
    pass`
      },
      {
        language: "c++",
        initialCode:
`class Solution {
public:
    bool bracketGuardian(string s) {
        
    }
};`
      },
      {
        language: "java",
        initialCode:
`class Solution {
    public boolean bracketGuardian(String s) {
        
    }
}`
      }
    ],
    driverCode: [
      {
        language: "javascript",
        code:
`const s = require('fs').readFileSync('/dev/stdin','utf8').trim();

// SOLUTION

console.log(bracketGuardian(s).toString());`
      },
      {
        language: "python",
        code:
`import sys
s = sys.stdin.read().strip()

# SOLUTION

print(str(bracket_guardian(s)).lower())`
      },
      {
        language: "c++",
        code:
`#include <bits/stdc++.h>
using namespace std;

// SOLUTION

int main() {
    string s; getline(cin, s);
    Solution sol;
    cout << (sol.bracketGuardian(s) ? "true" : "false") << endl;
    return 0;
}`
      },
      {
        language: "java",
        code:
`import java.util.*;
// SOLUTION
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";
        System.out.println(new Solution().bracketGuardian(s));
    }
}`
      }
    ],
    referenceSolution: [
      {
        language: "javascript",
        completeCode:
`function bracketGuardian(s) {
    const stack = [];
    const map = { ')': '(', '}': '{', ']': '[' };
    for (const c of s) {
        if ('({['.includes(c)) stack.push(c);
        else if (stack.pop() !== map[c]) return false;
    }
    return stack.length === 0;
}`
      },
      {
        language: "python",
        completeCode:
`def bracket_guardian(s: str) -> bool:
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    for c in s:
        if c in '({[':
            stack.append(c)
        elif not stack or stack[-1] != mapping.get(c):
            return False
        else:
            stack.pop()
    return len(stack) == 0`
      },
      {
        language: "c++",
        completeCode:
`class Solution {
public:
    bool bracketGuardian(string s) {
        stack<char> st;
        for (char c : s) {
            if (c=='(' || c=='{' || c=='[') st.push(c);
            else {
                if (st.empty()) return false;
                char top = st.top(); st.pop();
                if ((c==')' && top!='(') || (c=='}' && top!='{') || (c==']' && top!='['))
                    return false;
            }
        }
        return st.empty();
    }
};`
      },
      {
        language: "java",
        completeCode:
`class Solution {
    public boolean bracketGuardian(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c=='(' || c=='{' || c=='[') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if ((c==')' && top!='(') || (c=='}' && top!='{') || (c==']' && top!='['))
                    return false;
            }
        }
        return stack.isEmpty();
    }
}`
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // 3. CHAIN REVERSAL  (Reverse Linked List)
  //    Input:  n, space-separated values
  //    Output: reversed values space-separated
  // ═══════════════════════════════════════════════════════
  {
    title: "Chain Reversal",
    description: `Given a singly linked list, reverse it and return the head of the reversed list.

**Example:**
Input: 1 → 2 → 3 → 4 → 5
Output: 5 → 4 → 3 → 2 → 1

**Constraints:**
- 0 ≤ Number of nodes ≤ 5000
- -5000 ≤ Node.val ≤ 5000`,
    difficulty: "easy",
    tags: ["linkedList"],
    visibleTestCases: [
      { input: "5\n1 2 3 4 5", output: "5 4 3 2 1", explanation: "Full reversal" },
      { input: "2\n1 2",       output: "2 1",         explanation: "Two nodes" },
      { input: "1\n1",         output: "1",            explanation: "Single node unchanged" },
    ],
    hiddenTestCases: [
      { input: "4\n1 2 3 4",       output: "4 3 2 1"         },
      { input: "6\n6 5 4 3 2 1",   output: "1 2 3 4 5 6"     },
      { input: "3\n-1 0 1",        output: "1 0 -1"           },
      { input: "5\n10 20 30 40 50",output: "50 40 30 20 10"   },
    ],
    startCode: [
      {
        language: "javascript",
        initialCode:
`/**
 * Definition for singly-linked list.
 * function ListNode(val) { this.val = val; this.next = null; }
 *
 * @param {ListNode} head
 * @return {ListNode}
 */
function reverseChain(head) {
    
}`
      },
      {
        language: "python",
        initialCode:
`# class ListNode:
#     def __init__(self, val=0):
#         self.val = val
#         self.next = None

def reverse_chain(head):
    pass`
      },
      {
        language: "c++",
        initialCode:
`/**
 * struct ListNode {
 *     int val; ListNode* next;
 *     ListNode(int v) : val(v), next(nullptr) {}
 * };
 */
class Solution {
public:
    ListNode* reverseChain(ListNode* head) {
        
    }
};`
      },
      {
        language: "java",
        initialCode:
`/**
 * class ListNode {
 *     int val; ListNode next;
 *     ListNode(int v) { val = v; }
 * }
 */
class Solution {
    public ListNode reverseChain(ListNode head) {
        
    }
}`
      }
    ],
    driverCode: [
      {
        language: "javascript",
        code:
`const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');
const n = parseInt(lines[0]);
const vals = n > 0 ? lines[1].split(' ').map(Number) : [];

function ListNode(val) { this.val = val; this.next = null; }
let head = null, curr = null;
for (const v of vals) {
    const node = new ListNode(v);
    if (!head) head = node; else curr.next = node;
    curr = node;
}

// SOLUTION

const result = [];
let node = reverseChain(head);
while (node) { result.push(node.val); node = node.next; }
console.log(result.join(' '));`
      },
      {
        language: "python",
        code:
`import sys
lines = sys.stdin.read().strip().split('\\n')
n = int(lines[0])
vals = list(map(int, lines[1].split())) if n > 0 else []

class ListNode:
    def __init__(self, val=0):
        self.val = val
        self.next = None

head = None
for v in reversed(vals):
    node = ListNode(v)
    node.next = head
    head = node

# SOLUTION

result = []
node = reverse_chain(head)
while node:
    result.append(str(node.val))
    node = node.next
print(' '.join(result))`
      },
      {
        language: "c++",
        code:
`#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode* next; ListNode(int v):val(v),next(nullptr){} };

// SOLUTION

int main() {
    int n; cin >> n;
    ListNode *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int v; cin >> v;
        ListNode* node = new ListNode(v);
        if (!head) head = tail = node; else { tail->next = node; tail = node; }
    }
    Solution sol;
    ListNode* res = sol.reverseChain(head);
    while (res) { cout << res->val; if (res->next) cout << " "; res = res->next; }
    cout << endl;
    return 0;
}`
      },
      {
        language: "java",
        code:
`import java.util.*;
class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
// SOLUTION
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ListNode head = null, tail = null;
        for (int i = 0; i < n; i++) {
            ListNode node = new ListNode(sc.nextInt());
            if (head == null) head = tail = node; else { tail.next = node; tail = node; }
        }
        ListNode res = new Solution().reverseChain(head);
        StringBuilder sb = new StringBuilder();
        while (res != null) { sb.append(res.val); if (res.next != null) sb.append(" "); res = res.next; }
        System.out.println(sb);
    }
}`
      }
    ],
    referenceSolution: [
      {
        language: "javascript",
        completeCode:
`function reverseChain(head) {
    let prev = null, cur = head;
    while (cur) {
        const next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}`
      },
      {
        language: "python",
        completeCode:
`def reverse_chain(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`
      },
      {
        language: "c++",
        completeCode:
`class Solution {
public:
    ListNode* reverseChain(ListNode* head) {
        ListNode* prev = nullptr;
        while (head) {
            ListNode* next = head->next;
            head->next = prev;
            prev = head;
            head = next;
        }
        return prev;
    }
};`
      },
      {
        language: "java",
        completeCode:
`class Solution {
    public ListNode reverseChain(ListNode head) {
        ListNode prev = null;
        while (head != null) {
            ListNode next = head.next;
            head.next = prev;
            prev = head;
            head = next;
        }
        return prev;
    }
}`
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // 4. PEAK ALTITUDE  (Maximum Subarray / Kadane's)
  //    Input:  n, space-separated integers
  //    Output: maximum subarray sum
  // ═══════════════════════════════════════════════════════
  {
    title: "Peak Altitude",
    description: `A drone records altitude changes as an array of integers. Find the contiguous subarray with the highest total altitude gain and return that sum.

**Example:**
Input: altitudes = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Output: 6  (subarray [4, -1, 2, 1])

**Constraints:**
- 1 ≤ altitudes.length ≤ 10⁵
- -10⁴ ≤ altitudes[i] ≤ 10⁴`,
    difficulty: "medium",
    tags: ["array", "dp"],
    visibleTestCases: [
      { input: "9\n-2 1 -3 4 -1 2 1 -5 4", output: "6",  explanation: "[4,-1,2,1] sums to 6" },
      { input: "1\n1",                       output: "1",  explanation: "Single element" },
      { input: "5\n5 4 -1 7 8",              output: "23", explanation: "Whole array" },
    ],
    hiddenTestCases: [
      { input: "3\n-2 -1 -3",      output: "-1" },
      { input: "4\n1 -1 1 -1",     output: "1"  },
      { input: "6\n-1 2 3 -5 4 6", output: "10" },
      { input: "2\n-3 -2",         output: "-2" },
      { input: "4\n4 -3 5 -2",     output: "6"  },
    ],
    startCode: [
      {
        language: "javascript",
        initialCode:
`/**
 * @param {number[]} altitudes
 * @return {number}
 */
function peakAltitude(altitudes) {
    
}`
      },
      {
        language: "python",
        initialCode:
`def peak_altitude(altitudes: list[int]) -> int:
    pass`
      },
      {
        language: "c++",
        initialCode:
`class Solution {
public:
    int peakAltitude(vector<int>& altitudes) {
        
    }
};`
      },
      {
        language: "java",
        initialCode:
`class Solution {
    public int peakAltitude(int[] altitudes) {
        
    }
}`
      }
    ],
    driverCode: [
      {
        language: "javascript",
        code:
`const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');
const n = parseInt(lines[0]);
const altitudes = lines[1].split(' ').map(Number);

// SOLUTION

console.log(peakAltitude(altitudes));`
      },
      {
        language: "python",
        code:
`import sys
lines = sys.stdin.read().strip().split('\\n')
n = int(lines[0])
altitudes = list(map(int, lines[1].split()))

# SOLUTION

print(peak_altitude(altitudes))`
      },
      {
        language: "c++",
        code:
`#include <bits/stdc++.h>
using namespace std;

// SOLUTION

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    Solution sol;
    cout << sol.peakAltitude(a) << endl;
    return 0;
}`
      },
      {
        language: "java",
        code:
`import java.util.*;
// SOLUTION
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        System.out.println(new Solution().peakAltitude(a));
    }
}`
      }
    ],
    referenceSolution: [
      {
        language: "javascript",
        completeCode:
`function peakAltitude(altitudes) {
    let max = altitudes[0], cur = altitudes[0];
    for (let i = 1; i < altitudes.length; i++) {
        cur = Math.max(altitudes[i], cur + altitudes[i]);
        max = Math.max(max, cur);
    }
    return max;
}`
      },
      {
        language: "python",
        completeCode:
`def peak_altitude(altitudes: list[int]) -> int:
    max_sum = cur = altitudes[0]
    for num in altitudes[1:]:
        cur = max(num, cur + num)
        max_sum = max(max_sum, cur)
    return max_sum`
      },
      {
        language: "c++",
        completeCode:
`class Solution {
public:
    int peakAltitude(vector<int>& a) {
        int maxSum = a[0], cur = a[0];
        for (int i = 1; i < a.size(); i++) {
            cur = max(a[i], cur + a[i]);
            maxSum = max(maxSum, cur);
        }
        return maxSum;
    }
};`
      },
      {
        language: "java",
        completeCode:
`class Solution {
    public int peakAltitude(int[] a) {
        int max = a[0], cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            max = Math.max(max, cur);
        }
        return max;
    }
}`
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // 5. STAIRWAY COUNT  (Climbing Stairs)
  //    Input:  n
  //    Output: number of ways
  // ═══════════════════════════════════════════════════════
  {
    title: "Stairway Count",
    description: `A robot can climb a staircase by taking either 1 or 2 steps at a time. Given n steps, how many distinct ways can the robot reach the top?

**Example:**
Input: n = 4
Output: 5  (1+1+1+1, 2+1+1, 1+2+1, 1+1+2, 2+2)

**Constraints:**
- 1 ≤ n ≤ 45`,
    difficulty: "easy",
    tags: ["dp"],
    visibleTestCases: [
      { input: "2", output: "2",  explanation: "1+1 or 2" },
      { input: "3", output: "3",  explanation: "1+1+1, 1+2, 2+1" },
      { input: "4", output: "5",  explanation: "Five distinct ways" },
    ],
    hiddenTestCases: [
      { input: "1",  output: "1"          },
      { input: "5",  output: "8"          },
      { input: "10", output: "89"         },
      { input: "20", output: "10946"      },
      { input: "45", output: "1836311903" },
    ],
    startCode: [
      {
        language: "javascript",
        initialCode:
`/**
 * @param {number} n
 * @return {number}
 */
function stairwayCount(n) {
    
}`
      },
      {
        language: "python",
        initialCode:
`def stairway_count(n: int) -> int:
    pass`
      },
      {
        language: "c++",
        initialCode:
`class Solution {
public:
    long long stairwayCount(int n) {
        
    }
};`
      },
      {
        language: "java",
        initialCode:
`class Solution {
    public long stairwayCount(int n) {
        
    }
}`
      }
    ],
    driverCode: [
      {
        language: "javascript",
        code:
`const n = parseInt(require('fs').readFileSync('/dev/stdin','utf8').trim());

// SOLUTION

console.log(stairwayCount(n));`
      },
      {
        language: "python",
        code:
`import sys
n = int(sys.stdin.read().strip())

# SOLUTION

print(stairway_count(n))`
      },
      {
        language: "c++",
        code:
`#include <bits/stdc++.h>
using namespace std;

// SOLUTION

int main() {
    int n; cin >> n;
    Solution sol;
    cout << sol.stairwayCount(n) << endl;
    return 0;
}`
      },
      {
        language: "java",
        code:
`import java.util.*;
// SOLUTION
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(new Solution().stairwayCount(n));
    }
}`
      }
    ],
    referenceSolution: [
      {
        language: "javascript",
        completeCode:
`function stairwayCount(n) {
    if (n <= 2) return n;
    let a = 1, b = 2;
    for (let i = 3; i <= n; i++) [a, b] = [b, a + b];
    return b;
}`
      },
      {
        language: "python",
        completeCode:
`def stairway_count(n: int) -> int:
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`
      },
      {
        language: "c++",
        completeCode:
`class Solution {
public:
    long long stairwayCount(int n) {
        if (n <= 2) return n;
        long long a = 1, b = 2;
        for (int i = 3; i <= n; i++) { long long c = a + b; a = b; b = c; }
        return b;
    }
};`
      },
      {
        language: "java",
        completeCode:
`class Solution {
    public long stairwayCount(int n) {
        if (n <= 2) return n;
        long a = 1, b = 2;
        for (int i = 3; i <= n; i++) { long c = a + b; a = b; b = c; }
        return b;
    }
}`
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // 6. SIGNAL LOCATOR  (Binary Search)
  //    Input:  n, sorted array, target
  //    Output: index or -1
  // ═══════════════════════════════════════════════════════
  {
    title: "Signal Locator",
    description: `A radar system scans a sorted list of frequency signals. Given a sorted array and a target frequency, find its index using binary search. Return -1 if not found.

Your solution must run in O(log n) time.

**Example:**
Input: signals = [-1, 0, 3, 5, 9, 12], target = 9
Output: 4

**Constraints:**
- 1 ≤ signals.length ≤ 10⁴
- -10⁴ ≤ signals[i] ≤ 10⁴ (sorted, distinct)`,
    difficulty: "easy",
    tags: ["array"],
    visibleTestCases: [
      { input: "6\n-1 0 3 5 9 12\n9",  output: "4",  explanation: "9 is at index 4" },
      { input: "6\n-1 0 3 5 9 12\n2",  output: "-1", explanation: "2 is not present" },
    ],
    hiddenTestCases: [
      { input: "1\n5\n5",               output: "0"  },
      { input: "1\n5\n6",               output: "-1" },
      { input: "5\n1 3 5 7 9\n1",       output: "0"  },
      { input: "5\n1 3 5 7 9\n9",       output: "4"  },
      { input: "5\n1 3 5 7 9\n4",       output: "-1" },
      { input: "7\n2 4 6 8 10 12 14\n10", output: "4" },
    ],
    startCode: [
      {
        language: "javascript",
        initialCode:
`/**
 * @param {number[]} signals
 * @param {number} target
 * @return {number}
 */
function signalLocator(signals, target) {
    
}`
      },
      {
        language: "python",
        initialCode:
`def signal_locator(signals: list[int], target: int) -> int:
    pass`
      },
      {
        language: "c++",
        initialCode:
`class Solution {
public:
    int signalLocator(vector<int>& signals, int target) {
        
    }
};`
      },
      {
        language: "java",
        initialCode:
`class Solution {
    public int signalLocator(int[] signals, int target) {
        
    }
}`
      }
    ],
    driverCode: [
      {
        language: "javascript",
        code:
`const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');
const n = parseInt(lines[0]);
const signals = lines[1].split(' ').map(Number);
const target = parseInt(lines[2]);

// SOLUTION

console.log(signalLocator(signals, target));`
      },
      {
        language: "python",
        code:
`import sys
lines = sys.stdin.read().strip().split('\\n')
n = int(lines[0])
signals = list(map(int, lines[1].split()))
target = int(lines[2])

# SOLUTION

print(signal_locator(signals, target))`
      },
      {
        language: "c++",
        code:
`#include <bits/stdc++.h>
using namespace std;

// SOLUTION

int main() {
    int n; cin >> n;
    vector<int> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    int target; cin >> target;
    Solution sol;
    cout << sol.signalLocator(s, target) << endl;
    return 0;
}`
      },
      {
        language: "java",
        code:
`import java.util.*;
// SOLUTION
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = sc.nextInt();
        int target = sc.nextInt();
        System.out.println(new Solution().signalLocator(s, target));
    }
}`
      }
    ],
    referenceSolution: [
      {
        language: "javascript",
        completeCode:
`function signalLocator(signals, target) {
    let lo = 0, hi = signals.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (signals[mid] === target) return mid;
        if (signals[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`
      },
      {
        language: "python",
        completeCode:
`def signal_locator(signals: list[int], target: int) -> int:
    lo, hi = 0, len(signals) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if signals[mid] == target: return mid
        elif signals[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1`
      },
      {
        language: "c++",
        completeCode:
`class Solution {
public:
    int signalLocator(vector<int>& s, int target) {
        int lo = 0, hi = s.size() - 1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (s[mid] == target) return mid;
            if (s[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
};`
      },
      {
        language: "java",
        completeCode:
`class Solution {
    public int signalLocator(int[] s, int target) {
        int lo = 0, hi = s.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (s[mid] == target) return mid;
            if (s[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
}`
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // 7. FLOOD ISLANDS  (Number of Islands)
  //    Input:  rows cols, then grid of 1s and 0s
  //    Output: number of islands
  // ═══════════════════════════════════════════════════════
  {
    title: "Flood Islands",
    description: `Given a 2D grid of '1's (land) and '0's (water), count the number of islands.

An island is surrounded by water and is formed by connecting adjacent land cells horizontally or vertically.

**Example:**
Input:
1 1 0 0 0
1 1 0 0 0
0 0 1 0 0
0 0 0 1 1
Output: 3

**Constraints:**
- 1 ≤ rows, cols ≤ 300
- grid[i][j] is '0' or '1'`,
    difficulty: "medium",
    tags: ["graph"],
    visibleTestCases: [
      {
        input: "4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0",
        output: "1",
        explanation: "All connected land forms one island"
      },
      {
        input: "4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1",
        output: "3",
        explanation: "Three separate islands"
      },
    ],
    hiddenTestCases: [
      { input: "1 1\n1",                             output: "1" },
      { input: "1 1\n0",                             output: "0" },
      { input: "3 3\n1 0 1\n0 0 0\n1 0 1",           output: "4" },
      { input: "3 4\n1 1 0 0\n0 1 0 0\n0 0 0 1",     output: "2" },
      { input: "2 5\n1 0 1 0 1\n0 0 0 0 0",          output: "3" },
    ],
    startCode: [
      {
        language: "javascript",
        initialCode:
`/**
 * @param {number[][]} grid
 * @return {number}
 */
function floodIslands(grid) {
    
}`
      },
      {
        language: "python",
        initialCode:
`def flood_islands(grid: list[list[int]]) -> int:
    pass`
      },
      {
        language: "c++",
        initialCode:
`class Solution {
public:
    int floodIslands(vector<vector<int>>& grid) {
        
    }
};`
      },
      {
        language: "java",
        initialCode:
`class Solution {
    public int floodIslands(int[][] grid) {
        
    }
}`
      }
    ],
    driverCode: [
      {
        language: "javascript",
        code:
`const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const grid = [];
for (let i = 1; i <= rows; i++) grid.push(lines[i].split(' ').map(Number));

// SOLUTION

console.log(floodIslands(grid));`
      },
      {
        language: "python",
        code:
`import sys
lines = sys.stdin.read().strip().split('\\n')
rows, cols = map(int, lines[0].split())
grid = [list(map(int, lines[i+1].split())) for i in range(rows)]

# SOLUTION

print(flood_islands(grid))`
      },
      {
        language: "c++",
        code:
`#include <bits/stdc++.h>
using namespace std;

// SOLUTION

int main() {
    int r, c; cin >> r >> c;
    vector<vector<int>> grid(r, vector<int>(c));
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) cin >> grid[i][j];
    Solution sol;
    cout << sol.floodIslands(grid) << endl;
    return 0;
}`
      },
      {
        language: "java",
        code:
`import java.util.*;
// SOLUTION
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] grid = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) grid[i][j] = sc.nextInt();
        System.out.println(new Solution().floodIslands(grid));
    }
}`
      }
    ],
    referenceSolution: [
      {
        language: "javascript",
        completeCode:
`function floodIslands(grid) {
    const rows = grid.length, cols = grid[0].length;
    let count = 0;
    function dfs(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === 0) return;
        grid[r][c] = 0;
        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
    }
    for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
            if (grid[r][c] === 1) { dfs(r, c); count++; }
    return count;
}`
      },
      {
        language: "python",
        completeCode:
`def flood_islands(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    count = 0
    def dfs(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == 0:
            return
        grid[r][c] = 0
        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                dfs(r, c)
                count += 1
    return count`
      },
      {
        language: "c++",
        completeCode:
`class Solution {
    void dfs(vector<vector<int>>& g, int r, int c) {
        if (r<0||r>=(int)g.size()||c<0||c>=(int)g[0].size()||g[r][c]==0) return;
        g[r][c]=0;
        dfs(g,r+1,c); dfs(g,r-1,c); dfs(g,r,c+1); dfs(g,r,c-1);
    }
public:
    int floodIslands(vector<vector<int>>& grid) {
        int count = 0;
        for (int r=0;r<grid.size();r++)
            for (int c=0;c<grid[0].size();c++)
                if (grid[r][c]) { dfs(grid,r,c); count++; }
        return count;
    }
};`
      },
      {
        language: "java",
        completeCode:
`class Solution {
    void dfs(int[][] g, int r, int c) {
        if (r<0||r>=g.length||c<0||c>=g[0].length||g[r][c]==0) return;
        g[r][c]=0;
        dfs(g,r+1,c); dfs(g,r-1,c); dfs(g,r,c+1); dfs(g,r,c-1);
    }
    public int floodIslands(int[][] grid) {
        int count = 0;
        for (int r=0;r<grid.length;r++)
            for (int c=0;c<grid[0].length;c++)
                if (grid[r][c]==1) { dfs(grid,r,c); count++; }
        return count;
    }
}`
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // 8. RIVER CONFLUENCE  (Merge K Sorted — simplified: merge 2)
  //    Input:  m, arr1, n, arr2
  //    Output: merged sorted array
  // ═══════════════════════════════════════════════════════
  {
    title: "River Confluence",
    description: `Two rivers, each flowing in sorted order, merge into one. Given two sorted integer arrays, merge them into a single sorted array and return it.

**Example:**
Input: river1 = [1, 3, 5], river2 = [2, 4, 6]
Output: [1, 2, 3, 4, 5, 6]

**Constraints:**
- 0 ≤ river1.length, river2.length ≤ 5000
- -10⁹ ≤ river1[i], river2[j] ≤ 10⁹`,
    difficulty: "easy",
    tags: ["array"],
    visibleTestCases: [
      { input: "3\n1 3 5\n3\n2 4 6",  output: "1 2 3 4 5 6", explanation: "Alternating merge" },
      { input: "3\n1 2 3\n3\n4 5 6",  output: "1 2 3 4 5 6", explanation: "First all smaller" },
    ],
    hiddenTestCases: [
      { input: "0\n \n3\n1 2 3", output: "1 2 3" },
      { input: "3\n1 2 3\n0\n ", output: "1 2 3" },
      { input: "4\n1 2 3 4\n2\n5 6",   output: "1 2 3 4 5 6"   },
      { input: "3\n-3 -1 0\n3\n1 2 3", output: "-3 -1 0 1 2 3" },
      { input: "1\n5\n1\n5",           output: "5 5"           },
    ],
    startCode: [
      {
        language: "javascript",
        initialCode:
`/**
 * @param {number[]} river1
 * @param {number[]} river2
 * @return {number[]}
 */
function riverConfluence(river1, river2) {
    
}`
      },
      {
        language: "python",
        initialCode:
`def river_confluence(river1: list[int], river2: list[int]) -> list[int]:
    pass`
      },
      {
        language: "c++",
        initialCode:
`class Solution {
public:
    vector<int> riverConfluence(vector<int>& river1, vector<int>& river2) {
        
    }
};`
      },
      {
        language: "java",
        initialCode:
`class Solution {
    public int[] riverConfluence(int[] river1, int[] river2) {
        
    }
}`
      }
    ],
    driverCode: [
      {
        language: "javascript",
        code:
`const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');
const m = parseInt(lines[0]);
const river1 = m > 0 ? lines[1].split(' ').map(Number) : [];
const n = parseInt(lines[2]);
const river2 = n > 0 ? lines[3].split(' ').map(Number) : [];

// SOLUTION

console.log(riverConfluence(river1, river2).join(' '));`
      },
      {
        language: "python",
        code:
`import sys
lines = sys.stdin.read().strip().split('\\n')
m = int(lines[0])
river1 = list(map(int, lines[1].split())) if m > 0 else []
n = int(lines[2])
river2 = list(map(int, lines[3].split())) if n > 0 else []

# SOLUTION

print(*river_confluence(river1, river2))`
      },
      {
        language: "c++",
        code:
`#include <bits/stdc++.h>
using namespace std;

// SOLUTION

int main() {
    int m; cin >> m;
    vector<int> r1(m);
    for (int i = 0; i < m; i++) cin >> r1[i];
    int n; cin >> n;
    vector<int> r2(n);
    for (int i = 0; i < n; i++) cin >> r2[i];
    Solution sol;
    auto res = sol.riverConfluence(r1, r2);
    for (int i = 0; i < res.size(); i++) { if(i) cout<<" "; cout<<res[i]; }
    cout << endl;
    return 0;
}`
      },
      {
        language: "java",
        code:
`import java.util.*;
// SOLUTION
class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt();
        int[] r1 = new int[m];
        for (int i = 0; i < m; i++) r1[i] = sc.nextInt();
        int n = sc.nextInt();
        int[] r2 = new int[n];
        for (int i = 0; i < n; i++) r2[i] = sc.nextInt();
        int[] res = new Solution().riverConfluence(r1, r2);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < res.length; i++) { if(i>0) sb.append(" "); sb.append(res[i]); }
        System.out.println(sb);
    }
}`
      }
    ],
    referenceSolution: [
      {
        language: "javascript",
        completeCode:
`function riverConfluence(river1, river2) {
    const res = [];
    let i = 0, j = 0;
    while (i < river1.length && j < river2.length)
        res.push(river1[i] <= river2[j] ? river1[i++] : river2[j++]);
    while (i < river1.length) res.push(river1[i++]);
    while (j < river2.length) res.push(river2[j++]);
    return res;
}`
      },
      {
        language: "python",
        completeCode:
`def river_confluence(river1: list[int], river2: list[int]) -> list[int]:
    res = []
    i = j = 0
    while i < len(river1) and j < len(river2):
        if river1[i] <= river2[j]:
            res.append(river1[i]); i += 1
        else:
            res.append(river2[j]); j += 1
    res.extend(river1[i:])
    res.extend(river2[j:])
    return res`
      },
      {
        language: "c++",
        completeCode:
`class Solution {
public:
    vector<int> riverConfluence(vector<int>& r1, vector<int>& r2) {
        vector<int> res;
        merge(r1.begin(), r1.end(), r2.begin(), r2.end(), back_inserter(res));
        return res;
    }
};`
      },
      {
        language: "java",
        completeCode:
`class Solution {
    public int[] riverConfluence(int[] r1, int[] r2) {
        int[] res = new int[r1.length + r2.length];
        int i = 0, j = 0, k = 0;
        while (i < r1.length && j < r2.length)
            res[k++] = r1[i] <= r2[j] ? r1[i++] : r2[j++];
        while (i < r1.length) res[k++] = r1[i++];
        while (j < r2.length) res[k++] = r2[j++];
        return res;
    }
}`
      }
    ]
  },

]

// ─────────────────────────────────────────────────────────────────────
// SEED RUNNER
// ─────────────────────────────────────────────────────────────────────
async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log("✓ Connected to MongoDB\n")

  const admin = await User.findOne({ role: "admin" })
  if (!admin) {
    console.error("✗ No admin found. Create one via POST /auth/admin/register first.")
    process.exit(1)
  }
  console.log(`✓ Admin: ${admin.emailId}\n`)

  let created = 0, skipped = 0

  for (const p of PROBLEMS) {
    const existing = await Problem.findOne({ title: p.title })
    if (existing) {
      console.log(`  skip     "${p.title}"`)
      skipped++
      continue
    }

    // NOTE: we skip validation here for speed
    // To validate: call validateAndCreateProblem instead
    await Problem.create({ ...p, problemCreator: admin._id })
    console.log(`  ✓ seeded  "${p.title}" [${p.difficulty}]`)
    created++
  }

  console.log(`\n──────────────────────────`)
  console.log(`  Created : ${created}`)
  console.log(`  Skipped : ${skipped}`)
  console.log(`──────────────────────────`)

  await mongoose.disconnect()
  console.log("✓ Done")
}

seed().catch(err => { console.error(err); process.exit(1) })
